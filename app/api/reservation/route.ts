import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Initialize Resend with placeholder API key
// Replace with your actual Resend API key in production
const resend = new Resend(process.env.RESEND_API_KEY || "re_placeholder_key");

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, date, time, guests, specialRequests } = body;

    // Validate required fields
    if (!name || !email || !phone || !date || !time || !guests) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Format the date for display
    const formattedDate = new Date(date).toLocaleDateString("en-GB", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    // Send confirmation email to customer
    try {
      await resend.emails.send({
        from: "Persefon Restaurant <reservations@persefon.be>",
        to: email,
        subject: "🇬🇷 Reservation Confirmed - Persefon Restaurant",
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="utf-8">
            <title>Reservation Confirmation</title>
          </head>
          <body style="font-family: 'Georgia', serif; background-color: #faf8f3; margin: 0; padding: 20px;">
            <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(26, 58, 92, 0.1);">
              <!-- Header -->
              <div style="background-color: #1a3a5c; padding: 40px 30px; text-align: center;">
                <h1 style="color: #faf8f3; margin: 0; font-size: 32px;">Persefon 🇬🇷</h1>
                <p style="color: #b8a55a; margin: 10px 0 0; font-size: 14px; letter-spacing: 2px;">AUTHENTIC GREEK CUISINE</p>
              </div>
              
              <!-- Content -->
              <div style="padding: 40px 30px;">
                <h2 style="color: #1a3a5c; margin: 0 0 20px; font-size: 24px;">Reservation Confirmed!</h2>
                <p style="color: #1a3a5c; line-height: 1.6;">Dear ${name},</p>
                <p style="color: #1a3a5c; line-height: 1.6;">Thank you for choosing Persefon! Your reservation has been confirmed. We look forward to welcoming you.</p>
                
                <!-- Reservation Details -->
                <div style="background-color: #faf8f3; border-radius: 12px; padding: 25px; margin: 30px 0; border-left: 4px solid #c9623f;">
                  <h3 style="color: #c9623f; margin: 0 0 15px; font-size: 18px;">📅 Reservation Details</h3>
                  <table style="width: 100%; color: #1a3a5c;">
                    <tr>
                      <td style="padding: 8px 0; font-weight: bold;">Date:</td>
                      <td style="padding: 8px 0;">${formattedDate}</td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0; font-weight: bold;">Time:</td>
                      <td style="padding: 8px 0;">${time}</td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0; font-weight: bold;">Guests:</td>
                      <td style="padding: 8px 0;">${guests} ${guests === 1 ? "person" : "people"}</td>
                    </tr>
                    ${specialRequests ? `
                    <tr>
                      <td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Special Requests:</td>
                      <td style="padding: 8px 0;">${specialRequests}</td>
                    </tr>
                    ` : ""}
                  </table>
                </div>
                
                <!-- Location -->
                <div style="text-align: center; margin: 30px 0;">
                  <p style="color: #1a3a5c; margin: 0;"><strong>📍 Find Us</strong></p>
                  <p style="color: #1a3a5c; margin: 5px 0;">Groenplaats 30, 2000 Antwerp</p>
                  <p style="color: #1a3a5c; margin: 5px 0;">📞 +32 3 200 00 00</p>
                </div>
                
                <p style="color: #1a3a5c; line-height: 1.6; font-size: 14px;">If you need to modify or cancel your reservation, please contact us at least 2 hours in advance.</p>
              </div>
              
              <!-- Footer -->
              <div style="background-color: #1a3a5c; padding: 25px 30px; text-align: center;">
                <p style="color: #b8a55a; margin: 0; font-size: 14px;">See you soon! Σας περιμένουμε!</p>
                <p style="color: #faf8f3; margin: 10px 0 0; font-size: 12px; opacity: 0.7;">© ${new Date().getFullYear()} Persefon Restaurant</p>
              </div>
            </div>
          </body>
          </html>
        `,
      });
    } catch (emailError) {
      // Log error but don't fail the reservation
      console.error("Failed to send confirmation email:", emailError);
    }

    // Send notification email to restaurant
    try {
      await resend.emails.send({
        from: "Persefon Reservations <system@persefon.be>",
        to: "reservations@persefon.be",
        subject: `New Reservation: ${name} - ${formattedDate} at ${time}`,
        html: `
          <h2>New Reservation Received</h2>
          <ul>
            <li><strong>Name:</strong> ${name}</li>
            <li><strong>Email:</strong> ${email}</li>
            <li><strong>Phone:</strong> ${phone}</li>
            <li><strong>Date:</strong> ${formattedDate}</li>
            <li><strong>Time:</strong> ${time}</li>
            <li><strong>Guests:</strong> ${guests}</li>
            ${specialRequests ? `<li><strong>Special Requests:</strong> ${specialRequests}</li>` : ""}
          </ul>
        `,
      });
    } catch (emailError) {
      console.error("Failed to send restaurant notification:", emailError);
    }

    return NextResponse.json({
      success: true,
      message: "Reservation confirmed successfully",
      reservation: {
        name,
        email,
        date: formattedDate,
        time,
        guests,
      },
    });
  } catch (error) {
    console.error("Reservation error:", error);
    return NextResponse.json(
      { error: "Failed to process reservation" },
      { status: 500 }
    );
  }
}
