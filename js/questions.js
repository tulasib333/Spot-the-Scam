// ============================================================================
// Spot the Scam: Official 300 Questions Dataset
// 100 questions per case, balanced across 5 rotation cycles (20 questions each).
// Each set of 20 has exactly 5 False Authority, 5 False Urgency,
// 5 Personal Information Request, and 5 Legitimate (No warning sign).
// ============================================================================

// ============================================================================
// Case 1: Spotting Phishing Emails (100 total)
// ============================================================================
const case1Questions = [
    {
        "id": 1,
        "category": "False Authority",
        "sender": "ssa.notices@benefit-statements.net",
        "subject": "Your Social Security Statement is ready to view",
        "bodyLines": [
            "The Social Security Administration has issued your annual benefit statement.",
            "Open the attached file SSA- Statement.html to view your earnings record.",
            "Office of Communications, Social Security Administration"
        ],
        "message": "The Social Security Administration has issued your annual benefit statement. Open the attached file SSA- Statement.html to view your earnings record. Office of Communications, Social Security Administration",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "sender",
        "explanation": "Social Security emails come from addresses ending in .gov and tell you to sign in at SSA.gov yourself. This sender only borrows the agency's name."
    },
    {
        "id": 2,
        "category": "Personal Information Request",
        "sender": "billing@paymentnotice-center.com",
        "subject": "Action needed: Medicare Part B premium",
        "bodyLines": [
            "We were unable to process your Part B premium for this month.",
            "Please reply with your Medicare Number and the routing and account number for your premium payment.",
            "Premium Billing Unit"
        ],
        "message": "We were unable to process your Part B premium for this month. Please reply with your Medicare Number and the routing and account number for your premium payment. Premium Billing Unit",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Medicare won't contact you out of the blue for your Medicare Number, and it doesn't collect bank numbers by email. If you're unsure about a bill, call 1- 800- MEDICARE."
    },
    {
        "id": 3,
        "category": "No warning sign",
        "sender": "reminders@lakeviewfamilymed.com",
        "subject": "Appointment reminder: annual wellness visit",
        "bodyLines": [
            "This is a reminder of your annual wellness visit with Dr. Patel on Tuesday at 10:30 AM.",
            "Please bring your insurance card and a list of the medications you take.",
            "To reschedule, call the front desk at the number on your appointment card."
        ],
        "message": "This is a reminder of your annual wellness visit with Dr. Patel on Tuesday at 10:30 AM. Please bring your insurance card and a list of the medications you take. To reschedule, call the front desk at the number on your appointment card.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "It's about a visit you booked, asks for nothing, and points you to a number you already have."
    },
    {
        "id": 4,
        "category": "False Urgency",
        "sender": "alerts@coastal-trust-online.com",
        "subject": "Account hold notice",
        "bodyLines": [
            "Unusual activity has placed a temporary hold on your checking account.",
            "If you do not verify within 24 hours, your account and debit card will be permanently closed.",
            "Verify now at coastaltrust- verify.com/secure"
        ],
        "message": "Unusual activity has placed a temporary hold on your checking account. If you do not verify within 24 hours, your account and debit card will be permanently closed. Verify now at coastaltrust- verify.com/secure",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "The 24-hour threat is there to rush you. Banks don't close accounts because you ignored an email; call the number on the back of your card instead."
    },
    {
        "id": 5,
        "category": "Personal Information Request",
        "sender": "support@primeorder-help.com",
        "subject": "Problem with your recent order",
        "bodyLines": [
            "We could not charge your card for order #114-2280917.",
            "To keep your order, reply with your full card number, expiration date and the 3-digit code on the back.",
            "Customer Care Team"
        ],
        "message": "We could not charge your card for order #114-2280917. To keep your order, reply with your full card number, expiration date and the 3-digit code on the back. Customer Care Team",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "No real store asks you to email your full card number and security code. Check your orders by signing in to the store's website or app yourself."
    },
    {
        "id": 6,
        "category": "No warning sign",
        "sender": "newsletter@maplewoodseniorcenter.org",
        "subject": "December at Maplewood Senior Center",
        "bodyLines": [
            "Our holiday luncheon is Friday, December 18 at noon in the main hall.",
            "Chair yoga moves to Tuesdays and Thursdays at 9 AM starting in January.",
            "Questions? Stop by the front desk or call us during regular hours."
        ],
        "message": "Our holiday luncheon is Friday, December 18 at noon in the main hall. Chair yoga moves to Tuesdays and Thursdays at 9 AM starting in January. Questions? Stop by the front desk or call us during regular hours.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "A community newsletter that shares event details and asks nothing of you."
    },
    {
        "id": 7,
        "category": "False Authority",
        "sender": "cases@uscourts-juryservices.com",
        "subject": "Notice of failure to appear for jury duty",
        "bodyLines": [
            "Our records show you did not report for federal jury service on the date in your summons.",
            "A bench warrant has been prepared by the Clerk of Court under case number JR-24-0918.",
            "Contact Deputy Clerk M. Reynolds at (312) 555-0164 to resolve this matter."
        ],
        "message": "Our records show you did not report for federal jury service on the date in your summons. A bench warrant has been prepared by the Clerk of Court under case number JR-24-0918. Contact Deputy Clerk M. Reynolds at (312) 555-0164 to resolve this matter.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Naming a court official and a case number is meant to make the threat feel real. Courts don't settle missed jury duty by email; call the court using the number on its official website."
    },
    {
        "id": 8,
        "category": "False Urgency",
        "sender": "no-reply@powerco-billing.net",
        "subject": "FINAL NOTICE: Service disconnection today at 4:00 PM",
        "bodyLines": [
            "Your electric account is past due by $187.42.",
            "A technician will disconnect your service today at 4:00 PM unless payment is received.",
            "Pay by phone at (888) 555-0119 to stop disconnection."
        ],
        "message": "Your electric account is past due by $187.42. A technician will disconnect your service today at 4:00 PM unless payment is received. Pay by phone at (888) 555-0119 to stop disconnection.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Same-day shutoff threats are a pressure tactic. Check what you owe by calling the number on your actual power bill."
    },
    {
        "id": 9,
        "category": "No warning sign",
        "sender": "pharmacy@greenleafdrug.com",
        "subject": "Your prescription is ready for pickup",
        "bodyLines": [
            "Your refill is ready at Greenleaf Pharmacy, 410 Main Street.",
            "We'll hold it at the counter for 10 days.",
            "Pharmacy hours are Monday to Saturday, 9 AM to 7 PM."
        ],
        "message": "Your refill is ready at Greenleaf Pharmacy, 410 Main Street. We'll hold it at the counter for 10 days. Pharmacy hours are Monday to Saturday, 9 AM to 7 PM.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "It names the store, matches a normal refill and asks for no payment or personal details."
    },
    {
        "id": 10,
        "category": "Personal Information Request",
        "sender": "member- benefits@seniordiscountclub.org",
        "subject": "Confirm your membership to keep your discounts",
        "bodyLines": [
            "We are updating member records for the new year.",
            "Please confirm your date of birth, home address and Social Security number using the secure form below.",
            "Member Services"
        ],
        "message": "We are updating member records for the new year. Please confirm your date of birth, home address and Social Security number using the secure form below. Member Services",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "A discount club has no reason to need your Social Security number. Together with your birth date and address, it's enough to open accounts in your name."
    },
    {
        "id": 11,
        "category": "False Urgency",
        "sender": "security@mail-accountprotect.com",
        "subject": "Your mailbox will be deleted tonight",
        "bodyLines": [
            "Your mailbox has exceeded its storage limit.",
            "All messages and contacts will be permanently erased at midnight unless you upgrade now.",
            "Keep my mailbox: mailbox- upgrade.help/keep"
        ],
        "message": "Your mailbox has exceeded its storage limit. All messages and contacts will be permanently erased at midnight unless you upgrade now. Keep my mailbox: mailbox- upgrade.help/keep",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Threatening to erase everything at midnight is meant to make you click before you check. Look at your storage in your email app or on your provider's website."
    },
    {
        "id": 12,
        "category": "False Authority",
        "sender": "medicare.cardservices@gmail.com",
        "subject": "New Medicare card being issued",
        "bodyLines": [
            "Medicare is replacing paper cards with new plastic cards for all members.",
            "A Medicare representative will call you this week to confirm your details.",
            "Centers for Medicare & Medicaid Services"
        ],
        "message": "Medicare is replacing paper cards with new plastic cards for all members. A Medicare representative will call you this week to confirm your details. Centers for Medicare & Medicaid Services",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "sender",
        "explanation": "Medicare doesn't email from a Gmail address, and it won't call uninvited to confirm your details."
    },
    {
        "id": 13,
        "category": "No warning sign",
        "sender": "statements@heritagecreditunion.org",
        "subject": "Your November statement is available",
        "bodyLines": [
            "Your statement for checking account ending in 4471 is ready.",
            "To view it, sign in through our app or by typing our web address into your browser.",
            "We will never ask for your password or PIN by email."
        ],
        "message": "Your statement for checking account ending in 4471 is ready. To view it, sign in through our app or by typing our web address into your browser. We will never ask for your password or PIN by email.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "It shows only the last four digits, asks for nothing, and tells you to sign in the way you normally do."
    },
    {
        "id": 14,
        "category": "Personal Information Request",
        "sender": "billing@ezpass-tollservices.com",
        "subject": "Unpaid toll balance: $6.85",
        "bodyLines": [
            "Our records show an unpaid toll from a recent trip.",
            "To avoid a late fee, enter your driver's license number and credit card details at the link below.",
            "ezpass- tollservices.com/pay"
        ],
        "message": "Our records show an unpaid toll from a recent trip. To avoid a late fee, enter your driver's license number and credit card details at the link below. ezpass- tollservices.com/pay",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Fake toll notices are after your card and license numbers. The FTC says to check any toll balance through the agency's real website or phone number."
    },
    {
        "id": 15,
        "category": "False Authority",
        "sender": "fraud-dept@us-bankalerts.com",
        "subject": "Fraud Investigation Case #FD- 30917",
        "bodyLines": [
            "This is Officer James Carter of the Bank Fraud Investigation Unit, working with the Federal Trade Commission.",
            "Your accounts are linked to an active fraud investigation.",
            "Do not discuss this case with bank staff. Call me directly at (202) 555-0133."
        ],
        "message": "This is Officer James Carter of the Bank Fraud Investigation Unit, working with the Federal Trade Commission. Your accounts are linked to an active fraud investigation. Do not discuss this case with bank staff. Call me directly at (202) 555-0133.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line0",
        "explanation": "Mentioning the FTC is meant to sound official, but the FTC has no agents who contact you. Telling you to keep it from your bank is another giveaway."
    },
    {
        "id": 16,
        "category": "False Urgency",
        "sender": "orders@shopguard-receipts.com",
        "subject": "Auto-renewal charged: $399.99",
        "bodyLines": [
            "Thank you for renewing your Geek Squad Total Protection plan.",
            "$399.99 will post to your bank account within 24 hours.",
            "If you did not authorize this, call (888) 555-0177 immediately to cancel."
        ],
        "message": "Thank you for renewing your Geek Squad Total Protection plan. $399.99 will post to your bank account within 24 hours. If you did not authorize this, call (888) 555-0177 immediately to cancel.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line2",
        "explanation": "A surprise charge plus \"call immediately\" is a common opening for tech support scams. Check your bank or card statement yourself instead of calling."
    },
    {
        "id": 17,
        "category": "No warning sign",
        "sender": "office@stmarkslutheran.org",
        "subject": "Volunteer schedule for the holiday food drive",
        "bodyLines": [
            "Thank you for signing up to help with the food drive.",
            "Your shift is Saturday from 9 to 11 AM in the church hall.",
            "Just reply if you need to swap shifts with someone."
        ],
        "message": "Thank you for signing up to help with the food drive. Your shift is Saturday from 9 to 11 AM in the church hall. Just reply if you need to swap shifts with someone.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "It's about something you signed up for and only asks you to reply if your plans change."
    },
    {
        "id": 18,
        "category": "False Urgency",
        "sender": "claims@prize-clearinghouse- awards.com",
        "subject": "Claim your $2,500,000 prize within 48 hours",
        "bodyLines": [
            "Congratulations! Your entry was selected in our national sweepstakes.",
            "Pay the $499 processing fee within 48 hours or the prize goes to an alternate winner.",
            "Claims Department"
        ],
        "message": "Congratulations! Your entry was selected in our national sweepstakes. Pay the $499 processing fee within 48 hours or the prize goes to an alternate winner. Claims Department",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Real sweepstakes don't charge you to collect a prize. The 48-hour deadline is there to keep you from asking anyone first."
    },
    {
        "id": 19,
        "category": "Personal Information Request",
        "sender": "retiree-services@pension-verify- portal.com",
        "subject": "Annual pension verification required",
        "bodyLines": [
            "To continue your monthly pension payments, we must verify your identity.",
            "Reply with your full Social Security number, date of birth and the bank account where your payment is deposited.",
            "Retiree Services Center"
        ],
        "message": "To continue your monthly pension payments, we must verify your identity. Reply with your full Social Security number, date of birth and the bank account where your payment is deposited. Retiree Services Center",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Your pension plan already has these details. Call the plan at the number on a statement you got in the mail before sharing anything."
    },
    {
        "id": 20,
        "category": "False Authority",
        "sender": "irs-refunds@tax-refund-center.com",
        "subject": "IRS: You are eligible for a tax refund of $842.17",
        "bodyLines": [
            "After the annual review of your account, the Internal Revenue Service has determined you are owed a refund.",
            "Submit the refund form below to receive payment within 3 business days.",
            "IRS Refund Department"
        ],
        "message": "After the annual review of your account, the Internal Revenue Service has determined you are owed a refund. Submit the refund form below to receive payment within 3 business days. IRS Refund Department",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "sender",
        "explanation": "The IRS emails you only if you've signed up, and its emails come from addresses ending in irs.gov."
    },
    {
        "id": 21,
        "category": "Personal Information Request",
        "sender": "security@cloudphotos- backup.com",
        "subject": "Your photo library needs re-verification",
        "bodyLines": [
            "We noticed a sign- in to your photo account from a new device.",
            "To keep your photos safe, reply with your account password and the 6-digit code we just texted you.",
            "Account Security"
        ],
        "message": "We noticed a sign- in to your photo account from a new device. To keep your photos safe, reply with your account password and the 6-digit code we just texted you. Account Security",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "The FTC says anyone who asks for your verification code is a scammer. No real company needs your password by email either."
    },
    {
        "id": 22,
        "category": "False Authority",
        "sender": "lt.daniels@sheriff-warrant- division.com",
        "subject": "Outstanding warrant: response required",
        "bodyLines": [
            "This is Lieutenant R. Daniels of the County Sheriff's Civil Division.",
            "A warrant has been issued for your arrest for failing to answer a federal subpoena.",
            "To avoid being taken into custody, call (614) 555-0128 before 5 PM today."
        ],
        "message": "This is Lieutenant R. Daniels of the County Sheriff's Civil Division. A warrant has been issued for your arrest for failing to answer a federal subpoena. To avoid being taken into custody, call (614) 555-0128 before 5 PM today.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line0",
        "explanation": "Scammers use ranks and department names to frighten you. Law enforcement doesn't warn you by email or let you clear a warrant with a phone call."
    },
    {
        "id": 23,
        "category": "False Urgency",
        "sender": "support@streamflix-billing.com",
        "subject": "Your membership is on hold",
        "bodyLines": [
            "We couldn't process your last payment.",
            "Update your billing details within 12 hours or your account and viewing history will be deleted.",
            "Update now: streamflix- billing.com/update"
        ],
        "message": "We couldn't process your last payment. Update your billing details within 12 hours or your account and viewing history will be deleted. Update now: streamflix- billing.com/update",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "A short deadline and a threat to delete everything are meant to rush you. Open the streaming app directly to check your account."
    },
    {
        "id": 24,
        "category": "No warning sign",
        "sender": "noreply@riverbendlibrary.org",
        "subject": "Item on hold is ready",
        "bodyLines": [
            "The book you requested, The Thursday Murder Club, is ready at the Riverbend Main Library.",
            "It will be held at the front desk for 7 days.",
            "Bring your library card when you pick it up."
        ],
        "message": "The book you requested, The Thursday Murder Club, is ready at the Riverbend Main Library. It will be held at the front desk for 7 days. Bring your library card when you pick it up.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "It's about a book you asked for and only asks you to bring your card."
    },
    {
        "id": 25,
        "category": "False Authority",
        "sender": "oig-notice@ssa-investigations.org",
        "subject": "Your Social Security number has been flagged",
        "bodyLines": [
            "Your Social Security number has been flagged for suspicious activity.",
            "This notice is issued by Special Agent Lisa Morgan, SSA Office of the Inspector General, Badge #4471.",
            "Call (202) 555-0156 to speak with the agent assigned to your case."
        ],
        "message": "Your Social Security number has been flagged for suspicious activity. This notice is issued by Special Agent Lisa Morgan, SSA Office of the Inspector General, Badge #4471. Call (202) 555-0156 to speak with the agent assigned to your case.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Names, titles and badge numbers are easy to make up. The SSA Inspector General warns that scammers even use real officials' names, so look up Social Security's contact information on ssa.gov."
    },
    {
        "id": 26,
        "category": "No warning sign",
        "sender": "billing@sunvalleywater.com",
        "subject": "Your water bill is ready",
        "bodyLines": [
            "Your bill for the period ending November 30 is $48.20, due December 21.",
            "If you're enrolled in AutoPay, no action is needed.",
            "To view your bill, sign in at the web address printed on your paper statement."
        ],
        "message": "Your bill for the period ending November 30 is $48.20, due December 21. If you're enrolled in AutoPay, no action is needed. To view your bill, sign in at the web address printed on your paper statement.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "Normal billing details with no threats, and it points you to the website on your paper bill."
    },
    {
        "id": 27,
        "category": "Personal Information Request",
        "sender": "it-helpdesk@senioraccounts- update.com",
        "subject": "Password expiration notice",
        "bodyLines": [
            "Your email password expires today as part of a scheduled security upgrade.",
            "Reply with your current password so we can move your messages to the new system.",
            "Help Desk"
        ],
        "message": "Your email password expires today as part of a scheduled security upgrade. Reply with your current password so we can move your messages to the new system. Help Desk",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "No email provider needs you to send your current password. Change passwords only in your email app's settings or on the provider's website."
    },
    {
        "id": 28,
        "category": "False Urgency",
        "sender": "delivery@parcel-redelivery- usps.com",
        "subject": "USPS: Delivery attempt failed",
        "bodyLines": [
            "We attempted to deliver your package today, but the address was incomplete.",
            "Your package will be returned to sender in 24 hours unless you confirm your address and pay a $1.99 redelivery fee.",
            "usps-redelivery- help.com/confirm"
        ],
        "message": "We attempted to deliver your package today, but the address was incomplete. Your package will be returned to sender in 24 hours unless you confirm your address and pay a $1.99 redelivery fee. usps-redelivery- help.com/confirm",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "USPS says it does not charge a fee for redelivery. The 24-hour return threat is there to make you pay before you think."
    },
    {
        "id": 29,
        "category": "No warning sign",
        "sender": "deliveries@sunnyvalleymeals.org",
        "subject": "Your meal delivery schedule for next week",
        "bodyLines": [
            "Your meals will arrive Monday, Wednesday and Friday between 11 AM and 1 PM.",
            "There will be no delivery Thursday because of the holiday.",
            "Call your site coordinator if you need to make a change."
        ],
        "message": "Your meals will arrive Monday, Wednesday and Friday between 11 AM and 1 PM. There will be no delivery Thursday because of the holiday. Call your site coordinator if you need to make a change.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "A specific schedule from a service you already use, with no request for money or personal information."
    },
    {
        "id": 30,
        "category": "False Authority",
        "sender": "support@microsoft- securityteam.com",
        "subject": "Windows Security Alert: errors detected on your computer",
        "bodyLines": [
            "Microsoft Technical Support has detected that your computer is sending error reports and may be infected.",
            "A certified technician can fix this remotely at no charge.",
            "Call Microsoft Support at (888) 555-0102."
        ],
        "message": "Microsoft Technical Support has detected that your computer is sending error reports and may be infected. A certified technician can fix this remotely at no charge. Call Microsoft Support at (888) 555-0102.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line0",
        "explanation": "Microsoft doesn't monitor your computer and reach out about problems. The FTC warns that scammers pretend to be well-known tech companies to win your trust."
    },
    {
        "id": 31,
        "category": "Personal Information Request",
        "sender": "eligibility@medicare- benefitscheck.com",
        "subject": "You may qualify for a $900 grocery allowance",
        "bodyLines": [
            "Many people with Medicare now qualify for a monthly grocery allowance.",
            "To check your eligibility, enter your Medicare Number and date of birth on the form below.",
            "Benefits Eligibility Center"
        ],
        "message": "Many people with Medicare now qualify for a monthly grocery allowance. To check your eligibility, enter your Medicare Number and date of birth on the form below. Benefits Eligibility Center",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Your Medicare Number should go only to your doctors and the plans you chose. Offers that ask for it to \"check eligibility\" are how medical identity theft starts."
    },
    {
        "id": 32,
        "category": "False Urgency",
        "sender": "alerts@paypal-resolution- center.com",
        "subject": "Your account has been limited",
        "bodyLines": [
            "We've limited your account after a payment of $849.00 to BestTech Electronics.",
            "If you don't respond within 6 hours, the payment will be finalized and cannot be reversed.",
            "Dispute now: paypal-resolution- center.com/dispute"
        ],
        "message": "We've limited your account after a payment of $849.00 to BestTech Electronics. If you don't respond within 6 hours, the payment will be finalized and cannot be reversed. Dispute now: paypal-resolution- center.com/dispute",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "A short, final deadline is meant to scare you into clicking. Open the app or type the company's web address yourself to see if the payment is real."
    },
    {
        "id": 33,
        "category": "No warning sign",
        "sender": "sarah.chen.family@gmail.com",
        "subject": "Thanksgiving pictures",
        "bodyLines": [
            "Hi Mom, the kids are still talking about your pie from Thursday.",
            "I'll bring printed copies of the photos when we visit Sunday.",
            "Love you! Sarah"
        ],
        "message": "Hi Mom, the kids are still talking about your pie from Thursday. I'll bring printed copies of the photos when we visit Sunday. Love you! Sarah",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "A note from family about something you both know, with no links, money or requests."
    },
    {
        "id": 34,
        "category": "False Authority",
        "sender": "notices@treasury-unclaimed- funds.com",
        "subject": "Unclaimed federal funds in your name",
        "bodyLines": [
            "The U.S. Department of the Treasury is holding $3,240.00 in unclaimed funds under your name.",
            "These funds can be released only through our authorized processing center.",
            "Treasury Disbursement Office"
        ],
        "message": "The U.S. Department of the Treasury is holding $3,240.00 in unclaimed funds under your name. These funds can be released only through our authorized processing center. Treasury Disbursement Office",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line0",
        "explanation": "Using a government name makes free money sound official. Agencies don't email strangers about unclaimed money; search only through official sites you look up yourself."
    },
    {
        "id": 35,
        "category": "False Urgency",
        "sender": "tyler.help.now@outlook.com",
        "subject": "Please don't tell Mom",
        "bodyLines": [
            "Grandma, it's Tyler. I got in a car accident and I'm at the police station.",
            "I need $2,000 for bail in the next hour or they'll keep me here overnight.",
            "Please don't tell Mom and Dad, I'm so embarrassed."
        ],
        "message": "Grandma, it's Tyler. I got in a car accident and I'm at the police station. I need $2,000 for bail in the next hour or they'll keep me here overnight. Please don't tell Mom and Dad, I'm so embarrassed.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "A one-hour deadline and a plea for secrecy are classic family emergency scam moves. The FTC advises calling your grandchild on a number you know, or checking with another relative."
    },
    {
        "id": 36,
        "category": "Personal Information Request",
        "sender": "care@hearing-benefits- center.com",
        "subject": "Free hearing aids covered by your plan",
        "bodyLines": [
            "Good news: your plan now covers a free pair of digital hearing aids.",
            "To ship them, reply with your Medicare Number, Social Security number and your doctor's name.",
            "Hearing Benefits Team"
        ],
        "message": "Good news: your plan now covers a free pair of digital hearing aids. To ship them, reply with your Medicare Number, Social Security number and your doctor's name. Hearing Benefits Team",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Free medical equipment in exchange for your Medicare Number is a common fraud setup. The FCC advises against accepting free medical items in exchange for your information."
    },
    {
        "id": 37,
        "category": "No warning sign",
        "sender": "board@oakridgehoa.org",
        "subject": "Annual HOA meeting: Thursday, January 14 at 7 PM",
        "bodyLines": [
            "The annual homeowners meeting will be held in the clubhouse on Thursday, January 14 at 7 PM.",
            "The agenda and proposed budget are posted on the clubhouse bulletin board.",
            "Light refreshments will be served."
        ],
        "message": "The annual homeowners meeting will be held in the clubhouse on Thursday, January 14 at 7 PM. The agenda and proposed budget are posted on the clubhouse bulletin board. Light refreshments will be served.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "A routine meeting notice with no links, payments or requests."
    },
    {
        "id": 38,
        "category": "False Authority",
        "sender": "appleid-support@apple-id- supportcenter.com",
        "subject": "Your Apple ID was used to sign in on a new device",
        "bodyLines": [
            "Your Apple ID was used to sign in to iCloud on an iPhone in Miami, FL.",
            "If this was not you, call Apple Support at (888) 555-0185.",
            "Apple Inc."
        ],
        "message": "Your Apple ID was used to sign in to iCloud on an iPhone in Miami, FL. If this was not you, call Apple Support at (888) 555-0185. Apple Inc.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "sender",
        "explanation": "The address isn't Apple's, and a sign-in alert that tells you to call a number is a tech support trick. Check your account in your device's Settings."
    },
    {
        "id": 39,
        "category": "Personal Information Request",
        "sender": "recruiting@flexible-mystery- shopper.com",
        "subject": "Mystery shopper position: $400 per assignment",
        "bodyLines": [
            "You've been selected to become a paid mystery shopper.",
            "To set up direct deposit, send your bank account number, routing number and a photo of your driver's license.",
            "Recruiting Team"
        ],
        "message": "You've been selected to become a paid mystery shopper. To set up direct deposit, send your bank account number, routing number and a photo of your driver's license. Recruiting Team",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "You never applied, and a stranger's email is no place for your bank numbers and license photo. Together they're enough to steal your identity."
    },
    {
        "id": 40,
        "category": "False Urgency",
        "sender": "alerts@summitbank-secure.com",
        "subject": "Suspicious transfer: respond within 30 minutes",
        "bodyLines": [
            "A transfer of $2,450.00 to an unfamiliar account is pending.",
            "Use the link below to review the details.",
            "summitbank- secure.com/review"
        ],
        "message": "A transfer of $2,450.00 to an unfamiliar account is pending. Use the link below to review the details. summitbank- secure.com/review",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "subject",
        "explanation": "The 30-minute countdown in the subject line is meant to rush you. Call the number on the back of your debit card to check your account."
    },
    {
        "id": 41,
        "category": "False Urgency",
        "sender": "info@medicare- openenrollment-deadline.com",
        "subject": "Last day to keep your Medicare coverage",
        "bodyLines": [
            "Open Enrollment ends tonight at midnight.",
            "If you do not confirm your plan today, you may lose your Medicare coverage for next year.",
            "Confirm my coverage: medicare- openenrollment- deadline.com"
        ],
        "message": "Open Enrollment ends tonight at midnight. If you do not confirm your plan today, you may lose your Medicare coverage for next year. Confirm my coverage: medicare- openenrollment- deadline.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Missing Open Enrollment doesn't cancel your Medicare. The threat pushes you to act before you check Medicare.gov or call 1-800- MEDICARE."
    },
    {
        "id": 42,
        "category": "No warning sign",
        "sender": "orders@quiltersattic.com",
        "subject": "Your order has shipped",
        "bodyLines": [
            "Your order #20419 (2 yards of cotton fabric, 1 rotary cutter) shipped today by USPS.",
            "You can track it from the Order History page when you sign in to your account.",
            "Thanks for shopping with The Quilter's Attic!"
        ],
        "message": "Your order #20419 (2 yards of cotton fabric, 1 rotary cutter) shipped today by USPS. You can track it from the Order History page when you sign in to your account. Thanks for shopping with The Quilter's Attic!",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "It matches something you ordered, lists the items and doesn't ask for payment or a fee."
    },
    {
        "id": 43,
        "category": "Personal Information Request",
        "sender": "taxprep@freefile- seniorhelp.com",
        "subject": "Free tax filing help for seniors",
        "bodyLines": [
            "Our volunteers can prepare and file your return at no cost this season.",
            "To reserve a spot, email a photo of your Social Security card, last year's tax return and your bank account information.",
            "Senior Tax Help Line"
        ],
        "message": "Our volunteers can prepare and file your return at no cost this season. To reserve a spot, email a photo of your Social Security card, last year's tax return and your bank account information. Senior Tax Help Line",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Real free tax programs ask you to bring documents to an in-person appointment. They don't ask you to email your Social Security card and bank details to sign up."
    },
    {
        "id": 44,
        "category": "False Authority",
        "sender": "notice@dmv-state- services.com",
        "subject": "License suspension notice",
        "bodyLines": [
            "This is an official notice from the State Department of Motor Vehicles.",
            "Your driver's license will be suspended for unpaid traffic violations.",
            "Pay outstanding fines at dmv-state- services.com/pay"
        ],
        "message": "This is an official notice from the State Department of Motor Vehicles. Your driver's license will be suspended for unpaid traffic violations. Pay outstanding fines at dmv-state- services.com/pay",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line0",
        "explanation": "Calling itself \"an official notice\" is meant to make you trust it. Check with your state DMV by typing its website address yourself."
    },
    {
        "id": 45,
        "category": "No warning sign",
        "sender": "appointments@brightsmile- dental.com",
        "subject": "Time for your six- month cleaning",
        "bodyLines": [
            "Our records show you're due for your regular cleaning and checkup.",
            "Call the office or stop by the front desk to schedule a time that works for you.",
            "Bright Smile Family Dental, 22 Elm Street"
        ],
        "message": "Our records show you're due for your regular cleaning and checkup. Call the office or stop by the front desk to schedule a time that works for you. Bright Smile Family Dental, 22 Elm Street",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "A routine reminder from your dentist that leaves the next step to you."
    },
    {
        "id": 46,
        "category": "False Urgency",
        "sender": "support@antivirus-renewal- dept.com",
        "subject": "Your protection expires in 1 hour",
        "bodyLines": [
            "Your antivirus subscription is about to expire.",
            "Without protection, your computer may be at risk.",
            "Renew for $89.99 at antivirus-renewal- dept.com"
        ],
        "message": "Your antivirus subscription is about to expire. Without protection, your computer may be at risk. Renew for $89.99 at antivirus-renewal- dept.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "subject",
        "explanation": "The one-hour countdown is designed to panic you. If you have security software, check its status in the program on your computer, not from an email."
    },
    {
        "id": 47,
        "category": "False Authority",
        "sender": "m.hendricks@legal-notices- firm.com",
        "subject": "Regarding your grandson Michael",
        "bodyLines": [
            "I am attorney Mark Hendricks, representing your grandson Michael in a criminal matter.",
            "He has asked me to contact you about posting his bail.",
            "Please call my office at (404) 555-0191 to arrange payment."
        ],
        "message": "I am attorney Mark Hendricks, representing your grandson Michael in a criminal matter. He has asked me to contact you about posting his bail. Please call my office at (404) 555-0191 to arrange payment.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line0",
        "explanation": "Scammers pose as lawyers or officers calling for a grandchild, because a title makes the story harder to question. Call your grandson or his parents first."
    },
    {
        "id": 48,
        "category": "Personal Information Request",
        "sender": "rewards@consumer-opinion- rewards.com",
        "subject": "Thank you! Your $100 gift card is waiting",
        "bodyLines": [
            "Thanks for completing our 2- minute shopping survey.",
            "To send your reward, confirm your full name, home address, date of birth and credit card for the $1.95 shipping fee.",
            "Rewards Team"
        ],
        "message": "Thanks for completing our 2- minute shopping survey. To send your reward, confirm your full name, home address, date of birth and credit card for the $1.95 shipping fee. Rewards Team",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "The \"free\" gift card is bait to collect your identity details and card number. A real reward doesn't need your card to cover shipping."
    },
    {
        "id": 49,
        "category": "No warning sign",
        "sender": "giving@countyfoodbank.org",
        "subject": "Thank you for your donation",
        "bodyLines": [
            "Thank you for your gift of $50 to the County Food Bank on November 12.",
            "This email serves as your receipt for tax purposes.",
            "No goods or services were provided in exchange for your donation."
        ],
        "message": "Thank you for your gift of $50 to the County Food Bank on November 12. This email serves as your receipt for tax purposes. No goods or services were provided in exchange for your donation.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "A receipt for a gift you actually made, with no request for more money or information."
    },
    {
        "id": 50,
        "category": "False Urgency",
        "sender": "alert@socialmedia-security- team.com",
        "subject": "Your Facebook account will be disabled in 24 hours",
        "bodyLines": [
            "Your page has been reported for violating our community standards.",
            "If you do not appeal within 24 hours, your account will be permanently disabled.",
            "Submit an appeal: fb- appeal-center.com"
        ],
        "message": "Your page has been reported for violating our community standards. If you do not appeal within 24 hours, your account will be permanently disabled. Submit an appeal: fb- appeal-center.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "A 24-hour shutdown threat pushes you to sign in on a fake page. Real account notices appear inside the Facebook app itself."
    },
    {
        "id": 51,
        "category": "Personal Information Request",
        "sender": "policy@funeralplanning- services.com",
        "subject": "Prepaid funeral plan: confirm your policy",
        "bodyLines": [
            "Our records show a prepaid funeral plan was opened in your name.",
            "To keep the policy active, please reply with your Social Security number and the name of your bank.",
            "Policy Services"
        ],
        "message": "Our records show a prepaid funeral plan was opened in your name. To keep the policy active, please reply with your Social Security number and the name of your bank. Policy Services",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "If you never opened a plan, there's nothing to confirm. An email asking for your Social Security number is a red flag whatever the topic."
    },
    {
        "id": 52,
        "category": "False Authority",
        "sender": "refunds@consumer-refund- program.com",
        "subject": "FTC Refund Program: You are owed $417.50",
        "bodyLines": [
            "The Federal Trade Commission has approved a refund for you from a recent settlement.",
            "An FTC agent will contact you to process your payment.",
            "Reference ID: FTC- RF-55820"
        ],
        "message": "The Federal Trade Commission has approved a refund for you from a recent settlement. An FTC agent will contact you to process your payment. Reference ID: FTC- RF-55820",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "The FTC has no agents, so anyone claiming to be one is lying. You can see the FTC's real refund programs at ftc.gov/refunds."
    },
    {
        "id": 53,
        "category": "No warning sign",
        "sender": "alerts@lakeshorecu.org",
        "subject": "Your direct deposit has posted",
        "bodyLines": [
            "A direct deposit of $1,842.00 posted to your checking account ending in 2290 today.",
            "You can view the details in our mobile app.",
            "You're receiving this automatic alert because you turned it on in online banking."
        ],
        "message": "A direct deposit of $1,842.00 posted to your checking account ending in 2290 today. You can view the details in our mobile app. You're receiving this automatic alert because you turned it on in online banking.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "It's an alert you set up, shows only part of your account number, and doesn't ask you to click or reply."
    },
    {
        "id": 54,
        "category": "False Urgency",
        "sender": "notice@vehicle-warranty- services.com",
        "subject": "Final notice: vehicle warranty expiring today",
        "bodyLines": [
            "This is your final notice regarding your vehicle's factory warranty.",
            "Coverage ends at 5 PM today unless you activate an extension.",
            "Call (877) 555-0140 to speak with a warranty specialist."
        ],
        "message": "This is your final notice regarding your vehicle's factory warranty. Coverage ends at 5 PM today unless you activate an extension. Call (877) 555-0140 to speak with a warranty specialist.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "\"Final notice\" and a same-day cutoff are pressure tactics. Check your warranty with your dealer or the paperwork from your purchase."
    },
    {
        "id": 55,
        "category": "Personal Information Request",
        "sender": "processing@socialsecurity- cola-update.com",
        "subject": "Cost-of-living increase: update your direct deposit",
        "bodyLines": [
            "Your cost-of- living increase begins in January.",
            "To receive the higher payment, confirm your bank routing number, account number and Social Security number below.",
            "Benefits Processing"
        ],
        "message": "Your cost-of- living increase begins in January. To receive the higher payment, confirm your bank routing number, account number and Social Security number below. Benefits Processing",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Cost-of-living increases are automatic, so there's nothing to confirm. Social Security won't ask for your bank details or Social Security number by email."
    },
    {
        "id": 56,
        "category": "No warning sign",
        "sender": "events@harborviewlibrary.org",
        "subject": "Free class: Spotting scams online",
        "bodyLines": [
            "Join us for a free one-hour class on spotting online scams, Tuesday at 2 PM in Room B.",
            "No registration needed.",
            "Bring your phone or tablet if you'd like hands-on help."
        ],
        "message": "Join us for a free one-hour class on spotting online scams, Tuesday at 2 PM in Room B. No registration needed. Bring your phone or tablet if you'd like hands-on help.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "A local class announcement with no sign-up form, payment or personal questions."
    },
    {
        "id": 57,
        "category": "False Authority",
        "sender": "support@amazon-account- review.com",
        "subject": "Suspicious purchase on your account",
        "bodyLines": [
            "An order for an iPhone 16 Pro ($1,199.00) was placed using your account.",
            "Amazon's Fraud Prevention Department will call you to cancel it.",
            "Order #112-4487311- 0092"
        ],
        "message": "An order for an iPhone 16 Pro ($1,199.00) was placed using your account. Amazon's Fraud Prevention Department will call you to cancel it. Order #112-4487311- 0092",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "sender",
        "explanation": "The address isn't Amazon's, and fake \"suspicious purchase\" alerts often lead to a scam phone call. Check your orders in the Amazon app or website."
    },
    {
        "id": 58,
        "category": "False Urgency",
        "sender": "rx@canadianmeds- discount.com",
        "subject": "Your prescription discount expires tonight",
        "bodyLines": [
            "You've been pre- approved for 80% off brand-name prescriptions.",
            "This offer expires at midnight and cannot be extended.",
            "Order now: canadianmeds- discount.com"
        ],
        "message": "You've been pre- approved for 80% off brand-name prescriptions. This offer expires at midnight and cannot be extended. Order now: canadianmeds- discount.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "A midnight deadline on a huge discount is meant to stop you from asking your doctor or pharmacist first. Buy medicine only from a licensed pharmacy you know."
    },
    {
        "id": 59,
        "category": "Personal Information Request",
        "sender": "assistance@hometown-gas- electric.com",
        "subject": "Update your account for winter assistance",
        "bodyLines": [
            "You may qualify for winter heating assistance.",
            "Please reply with your Social Security number, date of birth and your online banking login so we can confirm your income.",
            "Customer Assistance"
        ],
        "message": "You may qualify for winter heating assistance. Please reply with your Social Security number, date of birth and your online banking login so we can confirm your income. Customer Assistance",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "No assistance program needs your online banking login. Apply for heating help through your local agency or the number on your utility bill."
    },
    {
        "id": 60,
        "category": "False Authority",
        "sender": "office@attorneygeneral- consumer-protection.com",
        "subject": "Fraud victim compensation",
        "bodyLines": [
            "The Office of the Attorney General has identified you as a victim of a recent fraud scheme.",
            "You are eligible to recover $5,000 through our Victim Recovery Program.",
            "A $250 filing fee is required to release your funds."
        ],
        "message": "The Office of the Attorney General has identified you as a victim of a recent fraud scheme. You are eligible to recover $5,000 through our Victim Recovery Program. A $250 filing fee is required to release your funds.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line0",
        "explanation": "Recovery scams pose as officials who can get lost money back for a fee. The SSA Inspector General warns that impostors also use the names of justice agencies to sound official."
    },
    {
        "id": 61,
        "category": "No warning sign",
        "sender": "info@greenvalleypharmacy.com",
        "subject": "Flu and COVID shots now available",
        "bodyLines": [
            "Flu and updated COVID- 19 vaccines are now available at our pharmacy counter.",
            "Walk- ins are welcome, or call the store to book a time.",
            "Please bring your Medicare or insurance card."
        ],
        "message": "Flu and updated COVID- 19 vaccines are now available at our pharmacy counter. Walk- ins are welcome, or call the store to book a time. Please bring your Medicare or insurance card.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "General news from your pharmacy. You decide whether to go, and you show your card in person, not by email."
    },
    {
        "id": 62,
        "category": "False Authority",
        "sender": "claims-review@hhs-oig-alerts.com",
        "subject": "Review of claims billed to your Medicare",
        "bodyLines": [
            "We are reviewing claims billed under your Medicare Number.",
            "This review is being conducted by Special Investigator Paul Grant of the HHS Office of Inspector General.",
            "He will call you this week to verify your identity."
        ],
        "message": "We are reviewing claims billed under your Medicare Number. This review is being conducted by Special Investigator Paul Grant of the HHS Office of Inspector General. He will call you this week to verify your identity.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Big titles and case details are easy to fake. Medicare won't call you uninvited to verify your identity; if a claim worries you, call 1-800- MEDICARE yourself."
    },
    {
        "id": 63,
        "category": "Personal Information Request",
        "sender": "support@streaming-tv-help.com",
        "subject": "Your TV account was locked",
        "bodyLines": [
            "Your account was locked after several failed sign-in attempts.",
            "To unlock it, reply with your email password and the last 4 digits of your Social Security number.",
            "Customer Support"
        ],
        "message": "Your account was locked after several failed sign-in attempts. To unlock it, reply with your email password and the last 4 digits of your Social Security number. Customer Support",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "A TV service has no reason to ask for your email password or any part of your Social Security number."
    },
    {
        "id": 64,
        "category": "False Urgency",
        "sender": "collections@medical-billing- recovery.com",
        "subject": "Past due medical bill: collections in 48 hours",
        "bodyLines": [
            "Your balance of $312.56 from a recent hospital visit is past due.",
            "If not paid within 48 hours, this account will be reported to all three credit bureaus.",
            "Pay now: medical- billing- recovery.com"
        ],
        "message": "Your balance of $312.56 from a recent hospital visit is past due. If not paid within 48 hours, this account will be reported to all three credit bureaus. Pay now: medical- billing- recovery.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Threats of credit damage in 48 hours are meant to make you pay without checking. Call the hospital's billing office using the number on a statement you received."
    },
    {
        "id": 65,
        "category": "False Authority",
        "sender": "pastor.james.trinity@gmail.com",
        "subject": "Quick favor",
        "bodyLines": [
            "Hi, this is Pastor James. I'm in a meeting and can't talk on the phone right now.",
            "I need you to pick up four $100 Apple gift cards for a member who is in the hospital.",
            "Send me photos of the backs of the cards and I'll pay you back Sunday."
        ],
        "message": "Hi, this is Pastor James. I'm in a meeting and can't talk on the phone right now. I need you to pick up four $100 Apple gift cards for a member who is in the hospital. Send me photos of the backs of the cards and I'll pay you back Sunday.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line0",
        "explanation": "Scammers pose as pastors, bosses and club leaders because people want to help them. The FTC says anyone who demands payment by gift card is always a scammer, so call your pastor at the church's number."
    },
    {
        "id": 66,
        "category": "Personal Information Request",
        "sender": "kits@dna-cancer-screening.com",
        "subject": "Free cancer screening kit for Medicare members",
        "bodyLines": [
            "Medicare now covers a free genetic test that can show your cancer risk early.",
            "Reply with your Medicare Number, date of birth and your doctor's name, and we'll mail your cheek swab kit.",
            "Genetic Health Services"
        ],
        "message": "Medicare now covers a free genetic test that can show your cancer risk early. Reply with your Medicare Number, date of birth and your doctor's name, and we'll mail your cheek swab kit. Genetic Health Services",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "\"Free\" genetic test offers are a known Medicare fraud scheme. Only your own doctor should order tests, and your Medicare Number should stay with people you know should have it."
    },
    {
        "id": 67,
        "category": "No warning sign",
        "sender": "circulation@pinecreeklibrary.org",
        "subject": "Your library card expires next month",
        "bodyLines": [
            "Your Pine Creek Library card expires on January 31.",
            "You can renew it at any branch desk with a photo ID; it takes about two minutes.",
            "Renewal is free."
        ],
        "message": "Your Pine Creek Library card expires on January 31. You can renew it at any branch desk with a photo ID; it takes about two minutes. Renewal is free.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "Renewal happens in person, costs nothing, and the email doesn't ask for any details."
    },
    {
        "id": 68,
        "category": "False Urgency",
        "sender": "port-alert@clearline-mobile.com",
        "subject": "Your number is being transferred",
        "bodyLines": [
            "A request was made to transfer your phone number to another carrier.",
            "If you did not request this, you must stop it within 15 minutes or you will lose service.",
            "Stop transfer: clearline- mobile.com/stop"
        ],
        "message": "A request was made to transfer your phone number to another carrier. If you did not request this, you must stop it within 15 minutes or you will lose service. Stop transfer: clearline- mobile.com/stop",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "The 15-minute window is designed to panic you. If you're worried about your phone account, call the number on your bill or visit the carrier's store."
    },
    {
        "id": 69,
        "category": "False Authority",
        "sender": "notices@socialsecurity-gov.us",
        "subject": "Message from the Social Security Administration",
        "bodyLines": [
            "Dear Beneficiary, your benefits statement has been updated.",
            "Download the attached PDF to review changes to your monthly payment.",
            "Social Security Administration, Office of Benefits"
        ],
        "message": "Dear Beneficiary, your benefits statement has been updated. Download the attached PDF to review changes to your monthly payment. Social Security Administration, Office of Benefits",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "sender",
        "explanation": "The address is built to look official, but \"socialsecurity- gov.us\" is not a .gov address. Real Social Security emails tell you to sign in at SSA.gov rather than open attachments."
    },
    {
        "id": 70,
        "category": "No warning sign",
        "sender": "classes@fitafter60.org",
        "subject": "Class canceled Thursday",
        "bodyLines": [
            "Thursday's 10 AM water aerobics class is canceled because the pool is being serviced.",
            "Classes resume on Monday at the regular time.",
            "See you in the water!"
        ],
        "message": "Thursday's 10 AM water aerobics class is canceled because the pool is being serviced. Classes resume on Monday at the regular time. See you in the water!",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "A simple schedule change with no links or requests."
    },
    {
        "id": 71,
        "category": "Personal Information Request",
        "sender": "support@zelle-payment-assist.com",
        "subject": "Payment pending: action required",
        "bodyLines": [
            "Someone sent you $200 through Zelle, but your account must be upgraded to receive it.",
            "Reply with your online banking username, password and debit card PIN to complete the upgrade.",
            "Payments Team"
        ],
        "message": "Someone sent you $200 through Zelle, but your account must be upgraded to receive it. Reply with your online banking username, password and debit card PIN to complete the upgrade. Payments Team",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "No payment service needs your banking password or PIN. Zelle money shows up in the bank app you already use; there's no \"upgrade\" needed to receive it."
    },
    {
        "id": 72,
        "category": "False Urgency",
        "sender": "notice@taxdebt-relief-office.com",
        "subject": "Final notice before levy",
        "bodyLines": [
            "Our records show you owe $4,816.00 in back taxes.",
            "If you don't call today, your Social Security benefits and bank account will be levied tomorrow morning.",
            "Call the Tax Resolution Office at (866) 555-0115."
        ],
        "message": "Our records show you owe $4,816.00 in back taxes. If you don't call today, your Social Security benefits and bank account will be levied tomorrow morning. Call the Tax Resolution Office at (866) 555-0115.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "The IRS starts with letters in the mail and lets you question what you owe. A \"call today or lose your benefits tomorrow\" threat is a pressure tactic."
    },
    {
        "id": 73,
        "category": "False Authority",
        "sender": "noreply@fedreserve-account- protection.com",
        "subject": "Federal Reserve notice: your bank accounts are at risk",
        "bodyLines": [
            "The Federal Reserve has flagged your bank accounts as compromised.",
            "To protect your savings, an officer will help you move your funds into a secure government account.",
            "Reference: FR- PROTECT-8812"
        ],
        "message": "The Federal Reserve has flagged your bank accounts as compromised. To protect your savings, an officer will help you move your funds into a secure government account. Reference: FR- PROTECT-8812",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line0",
        "explanation": "The Federal Reserve doesn't contact people about their bank accounts. The FTC says anyone who tells you to move your money to \"protect\" it is a scammer."
    },
    {
        "id": 74,
        "category": "No warning sign",
        "sender": "publicworks@brookfieldtownship.gov",
        "subject": "Fall leaf collection schedule",
        "bodyLines": [
            "Curbside leaf collection in your neighborhood will take place the week of November 30.",
            "Please rake leaves to the curb but keep them out of the street and storm drains.",
            "Brookfield Township Public Works"
        ],
        "message": "Curbside leaf collection in your neighborhood will take place the week of November 30. Please rake leaves to the curb but keep them out of the street and storm drains. Brookfield Township Public Works",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "A town service update with no request for money or information."
    },
    {
        "id": 75,
        "category": "Personal Information Request",
        "sender": "refunds@medicare-supplement- refund.com",
        "subject": "You are owed a premium refund",
        "bodyLines": [
            "Our audit found you overpaid your Medicare supplement premiums by $286.",
            "To issue your refund, reply with your bank account and routing numbers and your Medicare Number.",
            "Refund Processing"
        ],
        "message": "Our audit found you overpaid your Medicare supplement premiums by $286. To issue your refund, reply with your bank account and routing numbers and your Medicare Number. Refund Processing",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Refunds from your real insurer come by check or show up on your statement. A surprise refund that needs your bank and Medicare numbers is phishing."
    },
    {
        "id": 76,
        "category": "False Urgency",
        "sender": "maria.lopez.trip@outlook.com",
        "subject": "Stuck overseas, please help",
        "bodyLines": [
            "I'm so sorry to bother you. I'm in Lisbon and my wallet and passport were stolen.",
            "My flight leaves in 3 hours and I need $900 to pay the hotel before they'll let me leave.",
            "Can you send it today? I'll pay you back the minute I'm home."
        ],
        "message": "I'm so sorry to bother you. I'm in Lisbon and my wallet and passport were stolen. My flight leaves in 3 hours and I need $900 to pay the hotel before they'll let me leave. Can you send it today? I'll pay you back the minute I'm home.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "A friend's hacked email plus a \"flight leaves in 3 hours\" story is a classic. Call your friend on the number you know before sending anything."
    },
    {
        "id": 77,
        "category": "No warning sign",
        "sender": "care-team@heartwellcardiology.com",
        "subject": "Your test results are ready",
        "bodyLines": [
            "Your recent test results have been reviewed by Dr. Nguyen.",
            "Please sign in to the patient portal you set up at your last visit, or call the office with any questions.",
            "Heartwell Cardiology"
        ],
        "message": "Your recent test results have been reviewed by Dr. Nguyen. Please sign in to the patient portal you set up at your last visit, or call the office with any questions. Heartwell Cardiology",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "It doesn't include results or links, and it sends you to the portal you already set up."
    },
    {
        "id": 78,
        "category": "Personal Information Request",
        "sender": "accounts-team@googlemail- verify.com",
        "subject": "Your password was found in a data breach",
        "bodyLines": [
            "Google detected that your password appeared in a data breach.",
            "Reply with your current password and phone number so we can secure your account.",
            "Google Accounts Team"
        ],
        "message": "Google detected that your password appeared in a data breach. Reply with your current password and phone number so we can secure your account. Google Accounts Team",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "A real security alert tells you to change your password yourself, in your account settings. No one legitimate asks you to email your current password."
    },
    {
        "id": 79,
        "category": "False Authority",
        "sender": "inspector.watson@postal-inspection- service.com",
        "subject": "Package seized: statement required",
        "bodyLines": [
            "A package addressed to you was seized and found to contain prohibited items.",
            "This notice is issued by Postal Inspector D. Watson, U.S. Postal Inspection Service.",
            "Call (571) 555-0109 to give a statement and avoid charges."
        ],
        "message": "A package addressed to you was seized and found to contain prohibited items. This notice is issued by Postal Inspector D. Watson, U.S. Postal Inspection Service. Call (571) 555-0109 to give a statement and avoid charges.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Posing as a federal inspector is a way to frighten you into calling. Real investigators don't email threats like this; find the agency through its official website."
    },
    {
        "id": 80,
        "category": "False Urgency",
        "sender": "alerts@icloud-storage-full.com",
        "subject": "Last chance: your photos will be deleted",
        "bodyLines": [
            "Your iCloud storage is full.",
            "Photos and videos not backed up within 24 hours will be permanently deleted.",
            "Upgrade storage: icloud-storage- full.com"
        ],
        "message": "Your iCloud storage is full. Photos and videos not backed up within 24 hours will be permanently deleted. Upgrade storage: icloud-storage- full.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "\"Permanently deleted\" plus a deadline is a pressure tactic. Check your storage in your phone's Settings app."
    },
    {
        "id": 81,
        "category": "False Authority",
        "sender": "fraud- team@coastaltrust- alerts.co",
        "subject": "Coastal Trust Fraud Department",
        "bodyLines": [
            "This is Jessica Hall, Senior Investigator with the Coastal Trust Fraud Department.",
            "We need to review recent activity on your accounts with you.",
            "Please expect my call this afternoon."
        ],
        "message": "This is Jessica Hall, Senior Investigator with the Coastal Trust Fraud Department. We need to review recent activity on your accounts with you. Please expect my call this afternoon.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line0",
        "explanation": "Anyone can claim to be a bank investigator. Call the number on your card instead; the FTC says no real fraud department will ask you to move money or share a code."
    },
    {
        "id": 82,
        "category": "False Urgency",
        "sender": "notice@county- propertytax- office.com",
        "subject": "Property tax overdue: penalty applies tomorrow",
        "bodyLines": [
            "Your second-half property tax payment is overdue.",
            "A 10% penalty and a lien on your home will be added tomorrow if payment is not received today.",
            "Pay online: county- taxpay-portal.com"
        ],
        "message": "Your second-half property tax payment is overdue. A 10% penalty and a lien on your home will be added tomorrow if payment is not received today. Pay online: county- taxpay-portal.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Threatening a lien by tomorrow is a pressure tactic. Check your tax status on your county treasurer's official website or by calling the number on your tax bill."
    },
    {
        "id": 83,
        "category": "No warning sign",
        "sender": "residents@maplegro veretirement.org",
        "subject": "Holiday schedule for residents",
        "bodyLines": [
            "The dining room will close at 2 PM on Christmas Eve and reopen for brunch on Christmas Day at 10 AM.",
            "The shuttle to the mall runs as usual on Tuesday.",
            "Happy holidays from the Resident Services team."
        ],
        "message": "The dining room will close at 2 PM on Christmas Eve and reopen for brunch on Christmas Day at 10 AM. The shuttle to the mall runs as usual on Tuesday. Happy holidays from the Resident Services team.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "Routine schedule information with nothing to click or pay."
    },
    {
        "id": 84,
        "category": "Personal Information Request",
        "sender": "shipping@medicare- backbrace- program.com",
        "subject": "Your no-cost back brace is approved",
        "bodyLines": [
            "Your doctor has approved a no-cost back brace under your Medicare benefits.",
            "To ship it, please confirm your Medicare Number and your doctor's name and phone number.",
            "Medical Supply Center"
        ],
        "message": "Your doctor has approved a no-cost back brace under your Medicare benefits. To ship it, please confirm your Medicare Number and your doctor's name and phone number. Medical Supply Center",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "If your doctor really ordered something, the supplier would already have what it needs. Unrequested \"approved\" equipment is a common way to bill Medicare in your name."
    },
    {
        "id": 85,
        "category": "No warning sign",
        "sender": "linda.marsh.bookclu b@gmail.com",
        "subject": "Book club moved to my house",
        "bodyLines": [
            "Hi everyone, book club is at my house this month instead of the library.",
            "Same time, 7 PM Wednesday, and I'll make coffee.",
            "We're discussing Lessons in Chemistry, so finish those last chapters!"
        ],
        "message": "Hi everyone, book club is at my house this month instead of the library. Same time, 7 PM Wednesday, and I'll make coffee. We're discussing Lessons in Chemistry, so finish those last chapters!",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "A message from someone you know about a group you're in, with no links or requests."
    },
    {
        "id": 86,
        "category": "False Authority",
        "sender": "benefits.review@ma il-notices.com",
        "subject": "OFFICIAL NOTICE FROM THE SOCIAL SECURITY ADMINISTRATION",
        "bodyLines": [
            "We are reviewing records for people receiving retirement benefits.",
            "Please call the number below between 9 AM and 5 PM.",
            "(410) 555-0172"
        ],
        "message": "We are reviewing records for people receiving retirement benefits. Please call the number below between 9 AM and 5 PM. (410) 555-0172",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "subject",
        "explanation": "An agency name in capital letters is meant to win your trust before you notice who sent it. Real Social Security contact usually comes by mail or through your my Social Security account."
    },
    {
        "id": 87,
        "category": "False Urgency",
        "sender": "renewals@medicare -card-renewal.com",
        "subject": "Your Medicare card expires December 31",
        "bodyLines": [
            "Medicare cards issued before 2018 expire at the end of this year.",
            "If you don't request a replacement by December 31, your coverage could be interrupted.",
            "Request a new card: medicare-card- renewal.com"
        ],
        "message": "Medicare cards issued before 2018 expire at the end of this year. If you don't request a replacement by December 31, your coverage could be interrupted. Request a new card: medicare-card- renewal.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Your Medicare card doesn't expire, and a replacement is free through Medicare.gov or 1-800-MEDICARE. The deadline is made up to rush you."
    },
    {
        "id": 88,
        "category": "Personal Information Request",
        "sender": "claims@pharmacy- overcharge- settlement.com",
        "subject": "Class action settlement: claim your payment",
        "bodyLines": [
            "You may be entitled to a payment from a pharmacy overcharge settlement.",
            "To file a claim, enter your Social Security number, date of birth and online banking login on our claim form.",
            "Settlement Administrator"
        ],
        "message": "You may be entitled to a payment from a pharmacy overcharge settlement. To file a claim, enter your Social Security number, date of birth and online banking login on our claim form. Settlement Administrator",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Real settlement claims never need your online banking login. Look up the settlement yourself, or check the FTC's list at ftc.gov/refunds."
    },
    {
        "id": 89,
        "category": "No warning sign",
        "sender": "service@millersauto repair.com",
        "subject": "Your car is ready for pickup",
        "bodyLines": [
            "Your 2018 Honda CR-V is ready. The total is $284.16 for the oil change, tire rotation and front brake pads we discussed.",
            "You can pay at the counter when you pick it up.",
            "We're open until 6 PM."
        ],
        "message": "Your 2018 Honda CR-V is ready. The total is $284.16 for the oil change, tire rotation and front brake pads we discussed. You can pay at the counter when you pick it up. We're open until 6 PM.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "It describes work you approved, and you pay in person when you get your car."
    },
    {
        "id": 90,
        "category": "False Authority",
        "sender": "service@paypa1- billing.com",
        "subject": "Receipt for your payment to Apple Services",
        "bodyLines": [
            "You sent a payment of $529.99 to Apple Services.",
            "If you did not make this payment, contact us right away.",
            "Call PayPal Billing at (888) 555-0150."
        ],
        "message": "You sent a payment of $529.99 to Apple Services. If you did not make this payment, contact us right away. Call PayPal Billing at (888) 555-0150.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "sender",
        "explanation": "Look closely: \"paypa1\" uses the number 1 in place of the letter l. CISA warns that look- alike spellings are a common phishing trick, so check payments in the app yourself."
    },
    {
        "id": 91,
        "category": "False Urgency",
        "sender": "alert@mail-security- check.com",
        "subject": "Unusual sign-in on your account",
        "bodyLines": [
            "Someone signed in to your email account from a device in Phoenix, Arizona.",
            "If you don't confirm it was you within 1 hour, your account will be locked for 30 days.",
            "Confirm activity: mail- security- check.com/confirm"
        ],
        "message": "Someone signed in to your email account from a device in Phoenix, Arizona. If you don't confirm it was you within 1 hour, your account will be locked for 30 days. Confirm activity: mail- security- check.com/confirm",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "A one-hour window and a 30-day lockout are pressure, not policy. Open your email app and check recent activity in its security settings."
    },
    {
        "id": 92,
        "category": "No warning sign",
        "sender": "membership@value warehouseclub.com",
        "subject": "Your membership renews next month",
        "bodyLines": [
            "Your Executive membership will renew automatically on January 15 for $130.",
            "To change or cancel, visit any member services desk or sign in to your account on our website.",
            "Thank you for being a member."
        ],
        "message": "Your Executive membership will renew automatically on January 15 for $130. To change or cancel, visit any member services desk or sign in to your account on our website. Thank you for being a member.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "It gives plenty of notice, has no countdown or phone number to call, and lets you handle changes yourself."
    },
    {
        "id": 93,
        "category": "Personal Information Request",
        "sender": "intake@wellness- patient-update.com",
        "subject": "Update your patient records before your visit",
        "bodyLines": [
            "Please update your records before your next appointment.",
            "Reply with your full Social Security number, Medicare Number and a photo of your driver's license.",
            "Patient Intake"
        ],
        "message": "Please update your records before your next appointment. Reply with your full Social Security number, Medicare Number and a photo of your driver's license. Patient Intake",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Doctors' offices check your ID and insurance card at the front desk. An email from an unfamiliar address asking for all three is an identity theft attempt."
    },
    {
        "id": 94,
        "category": "False Authority",
        "sender": "cyber.division@fbi- case-files.com",
        "subject": "FBI Cyber Division: your identity was used in a crime",
        "bodyLines": [
            "The FBI Cyber Division has linked your Social Security number to a money laundering case.",
            "Special Agent Tom Reyes will guide you through clearing your name.",
            "Do not discuss this matter with family members."
        ],
        "message": "The FBI Cyber Division has linked your Social Security number to a money laundering case. Special Agent Tom Reyes will guide you through clearing your name. Do not discuss this matter with family members.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line0",
        "explanation": "Impostors use the FBI's name to frighten you, then demand secrecy so no one can talk you out of it. The SSA Inspector General lists demands for secrecy as a sign of a scam."
    },
    {
        "id": 95,
        "category": "False Urgency",
        "sender": "donate@hurricane- relief-fund-now.org",
        "subject": "Families need help TONIGHT",
        "bodyLines": [
            "Thousands of families lost everything in last week's hurricane.",
            "Gifts made before midnight will be matched, so please give now by gift card or wire transfer.",
            "Hurricane Relief Fund Now"
        ],
        "message": "Thousands of families lost everything in last week's hurricane. Gifts made before midnight will be matched, so please give now by gift card or wire transfer. Hurricane Relief Fund Now",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Real charities take checks or credit cards and don't push midnight deadlines. Gift cards and wire transfers are payment methods scammers prefer."
    },
    {
        "id": 96,
        "category": "Personal Information Request",
        "sender": "claims@unclaimed- lifeinsurance- search.com",
        "subject": "Unclaimed life insurance in your family name",
        "bodyLines": [
            "Our search found an unclaimed life insurance policy naming you as beneficiary.",
            "To begin the claim, provide your Social Security number, date of birth and mother's maiden name.",
            "Claims Research Office"
        ],
        "message": "Our search found an unclaimed life insurance policy naming you as beneficiary. To begin the claim, provide your Social Security number, date of birth and mother's maiden name. Claims Research Office",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Your mother's maiden name and Social Security number unlock many accounts. Search for lost policies only through your state's insurance department."
    },
    {
        "id": 97,
        "category": "No warning sign",
        "sender": "plan- news@sunrisehealth plan.com",
        "subject": "Your Annual Notice of Change is in the mail",
        "bodyLines": [
            "Your Annual Notice of Change for next year has been mailed to your home.",
            "It explains any changes to your costs and covered drugs starting January 1.",
            "If you have questions, call Member Services at the number on the back of your member ID card."
        ],
        "message": "Your Annual Notice of Change for next year has been mailed to your home. It explains any changes to your costs and covered drugs starting January 1. If you have questions, call Member Services at the number on the back of your member ID card.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "suspiciousTarget": "none",
        "explanation": "Medicare plans send an Annual Notice of Change every fall. This email asks for nothing and points you to the number on your own card."
    },
    {
        "id": 98,
        "category": "False Authority",
        "sender": "survey@census- bureau-2027.com",
        "subject": "U.S. Census Bureau: required household survey",
        "bodyLines": [
            "Your household has been selected for a required U.S. Census Bureau survey.",
            "Failing to respond may result in a fine.",
            "Complete the survey here: census-bureau- 2027.com/survey"
        ],
        "message": "Your household has been selected for a required U.S. Census Bureau survey. Failing to respond may result in a fine. Complete the survey here: census-bureau- 2027.com/survey",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "sender",
        "explanation": "The Census Bureau's real website and emails end in .gov. If you're unsure about a survey, look it up on census.gov yourself."
    },
    {
        "id": 99,
        "category": "Personal Information Request",
        "sender": "payments@marketpl ace-buyer- payments.com",
        "subject": "Buyer payment waiting for your listing",
        "bodyLines": [
            "A buyer paid $350 for your dining table through Marketplace.",
            "To release the funds, enter your debit card number, PIN and online banking password on the payment page.",
            "Marketplace Payments"
        ],
        "message": "A buyer paid $350 for your dining table through Marketplace. To release the funds, enter your debit card number, PIN and online banking password on the payment page. Marketplace Payments",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Selling something never requires your PIN or banking password. Fake \"payment waiting\" emails target sellers to steal account access."
    },
    {
        "id": 100,
        "category": "False Urgency",
        "sender": "billing@cityparking- tickets.com",
        "subject": "Unpaid parking citation: fine doubles tomorrow",
        "bodyLines": [
            "Citation #PK-77214 for $45.00 remains unpaid.",
            "After midnight tonight, the amount doubles to $90 and a hold may be placed on your vehicle registration.",
            "Pay now: cityparking- tickets.com/pay"
        ],
        "message": "Citation #PK-77214 for $45.00 remains unpaid. After midnight tonight, the amount doubles to $90 and a hold may be placed on your vehicle registration. Pay now: cityparking- tickets.com/pay",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "suspiciousTarget": "line1",
        "explanation": "Doubling a fine overnight is designed to rush you. Look up any real tickets on your city's official website."
    }
];

// ============================================================================
// Case 2: Everyday Decision Dilemmas (100 total)
// ============================================================================
const case2Scenarios = [
    {
        "id": 1,
        "category": "False Authority",
        "title": "Call from Social Security",
        "scenario": "Your phone rings and the caller ID reads Social Security Admin. A man says: \u201cThis is Officer Grant with the Social Security Administration. Your number has been used in a crime in Texas and will be suspended today.\u201d",
        "options": [
            "Hang up and contact Social Security yourself through ssa.gov",
            "Stay on the line and answer his questions to clear your name",
            "Ask for his badge number, then do what he says",
            "Call back the number that showed on your caller ID"
        ],
        "correctAnswer": "Hang up and contact Social Security yourself through ssa.gov",
        "explanation": "Caller ID can be faked, and Social Security doesn't suspend numbers or threaten you. The SSA Inspector General says to stop, think scam, and report it at ssa.gov/scam."
    },
    {
        "id": 2,
        "category": "False Urgency",
        "title": "Text from a grandson",
        "scenario": "You get a text from a number you don\u2019t recognize: \u201cGrandma its Ethan, I\u2019m in the ER after a crash and need $800 for the bill in the next hour. Please hurry, my phone is dying.\u201d",
        "options": [
            "Call Ethan or his parents on the numbers you already have",
            "Send the money right away since it\u2019s only $800",
            "Text back asking which hospital, then send the money",
            "Wait an hour to see if he texts again"
        ],
        "correctAnswer": "Call Ethan or his parents on the numbers you already have",
        "explanation": "The rush is the point. The FTC says to call your loved one on a number you know is theirs, or check with another family member, before sending anything."
    },
    {
        "id": 3,
        "category": "Personal Information Request",
        "title": "Medicare card call",
        "scenario": "A friendly caller says: \u201cHi, I\u2019m with Medicare enrollment on a recorded line. To mail your new benefits card, I just need to confirm your Medicare Number.\u201d",
        "options": [
            "Hang up; Medicare doesn\u2019t call to ask for your number",
            "Give the number since it\u2019s only to mail a card",
            "Give just the last four digits",
            "Ask them to read your number first, then confirm it"
        ],
        "correctAnswer": "Hang up; Medicare doesn\u2019t call to ask for your number",
        "explanation": "Medicare won't call uninvited to ask for personal information. The FCC notes scammers often claim to be on a \"recorded line\" to sound official."
    },
    {
        "id": 4,
        "category": "No warning sign",
        "title": "Pharmacy text",
        "scenario": "You get a text from the pharmacy where you fill your prescriptions: \u201cGreenleaf Pharmacy: Your prescription is ready for pickup at 410 Main St. Questions? Call the store.\u201d",
        "options": [
            "Pick it up as usual",
            "Reply with your date of birth so they can verify you",
            "Report it as spam, since pharmacies never text",
            "Call back the number that texted you to confirm your insurance"
        ],
        "correctAnswer": "Pick it up as usual",
        "explanation": "It matches a refill you expected, names your store and asks for nothing. That's what a routine message looks like."
    },
    {
        "id": 5,
        "category": "False Urgency",
        "title": "Computer alarm",
        "scenario": "While you\u2019re reading the news, your screen fills with a red warning and a loud alarm: \u201cWINDOWS DEFENDER ALERT! Your computer is locked. Do NOT restart. Call Microsoft Support at 1-888-555-0123 immediately.\u201d",
        "options": [
            "Don\u2019t call; close the browser, and restart the computer if it won\u2019t close",
            "Call the number since it says Microsoft",
            "Leave the computer on and wait for it to clear",
            "Click OK on the warning to make it stop"
        ],
        "correctAnswer": "Don\u2019t call; close the browser, and restart the computer if it won\u2019t close",
        "explanation": "The FTC says real security warnings never ask you to call a phone number. The alarm and the \"do not restart\" line are there to scare you into calling."
    },
    {
        "id": 6,
        "category": "False Authority",
        "title": "Bank fraud department call",
        "scenario": "Caller ID shows your bank\u2019s name. A woman says: \u201cThis is Michelle from the fraud department. We stopped a $1,900 charge. To protect your savings, I\u2019ll help you move it to a new secure account.\u201d",
        "options": [
            "Hang up and call the number on the back of your debit card",
            "Follow her steps while she stays on the line",
            "Move only half your savings to be safe",
            "Ask her to text you a confirmation first"
        ],
        "correctAnswer": "Hang up and call the number on the back of your debit card",
        "explanation": "Caller ID can show your bank's name even when it's a scammer. The FTC says anyone who tells you to move money to protect it is a scammer."
    },
    {
        "id": 7,
        "category": "No warning sign",
        "title": "Doctor\u2019s office voicemail",
        "scenario": "You get a voicemail from your doctor\u2019s office: \u201cHi, this is Karen at Lakeview Family Medicine confirming your appointment Thursday at 9 AM. Please call us if you need to reschedule.\u201d",
        "options": [
            "Keep the appointment, or call the office number you already have to change it",
            "Call back and give your Social Security number to confirm",
            "Ignore it, since offices never call",
            "Block the number to be safe"
        ],
        "correctAnswer": "Keep the appointment, or call the office number you already have to change it",
        "explanation": "It's about a visit you booked and asks for nothing. Calling the office number you already know is a good habit either way."
    },
    {
        "id": 8,
        "category": "Personal Information Request",
        "title": "Verification code call",
        "scenario": "You get a text with a 6-digit code you didn\u2019t ask for. A minute later someone calls: \u201cHi, this is your phone company. We sent you a code to fix a billing error. Can you read it back to me?\u201d",
        "options": [
            "Don\u2019t share the code; hang up and call your phone company yourself",
            "Read the code since they sent it",
            "Read only the first three digits",
            "Ask them to send a new code and share that one"
        ],
        "correctAnswer": "Don\u2019t share the code; hang up and call your phone company yourself",
        "explanation": "The FTC says anyone who asks for your verification code is a scammer. The code lets them into your account."
    },
    {
        "id": 9,
        "category": "False Authority",
        "title": "IRS robocall",
        "scenario": "An automated voice says: \u201cThis is the Internal Revenue Service. A lawsuit has been filed against you for tax fraud. Press 1 now to speak with an IRS agent.\u201d",
        "options": [
            "Hang up; the IRS usually contacts you first by mail",
            "Press 1 to find out what it\u2019s about",
            "Call back later and ask for the agent\u2019s name",
            "Press 2 to be removed from the list"
        ],
        "correctAnswer": "Hang up; the IRS usually contacts you first by mail",
        "explanation": "The IRS usually starts with a letter in the mail and lists threats and rushed demands as scam warning signs. If you're worried, check your account at IRS.gov."
    },
    {
        "id": 10,
        "category": "No warning sign",
        "title": "Bank purchase alert",
        "scenario": "You bought groceries at Kroger this morning. Now a text arrives from the number your bank alerts always come from: \u201cCoastal Trust: Did you make a $62.18 purchase at Kroger? Reply YES or NO.\u201d",
        "options": [
            "Reply YES; it matches your purchase and asks for nothing else",
            "Reply with your card number to prove it\u2019s you",
            "Call a number from a different text to confirm",
            "Cancel your card right away"
        ],
        "correctAnswer": "Reply YES; it matches your purchase and asks for nothing else",
        "explanation": "Banks do send simple yes-or- no alerts. This one matches your own purchase and asks for no codes or account details. If anything more is asked, stop and call the number on your card."
    },
    {
        "id": 11,
        "category": "False Urgency",
        "title": "Power shutoff call",
        "scenario": "A caller says: \u201cThis is Atlantic Power and Light. Your electricity will be shut off in 45 minutes for an unpaid balance. Pay $340 with a prepaid card to stop the disconnection.\u201d",
        "options": [
            "Hang up and call the number on your power bill",
            "Pay so you don\u2019t lose power in the cold",
            "Ask for a little more time, then pay",
            "Offer your bank account number instead of a prepaid card"
        ],
        "correctAnswer": "Hang up and call the number on your power bill",
        "explanation": "Utilities don't demand same- day payment by prepaid card. A deadline in minutes is there to keep you from checking your bill."
    },
    {
        "id": 12,
        "category": "Personal Information Request",
        "title": "Free medical alert device",
        "scenario": "A caller says: \u201cCongratulations, you qualify for a free medical alert device. To ship it, I just need your date of birth, Medicare Number and the name of your bank.\u201d",
        "options": [
            "Say no and hang up",
            "Give your date of birth but not your Medicare Number",
            "Give everything since the device is free",
            "Give only your bank\u2019s name, since that isn\u2019t secret"
        ],
        "correctAnswer": "Say no and hang up",
        "explanation": "A free item doesn't require your Medicare Number or bank. The FCC advises against accepting free medical offers in exchange for your information."
    },
    {
        "id": 13,
        "category": "False Authority",
        "title": "Water department at the door",
        "scenario": "A man in a safety vest with a badge knocks on your door: \u201cCounty Water Department. We need to come in and test your tap water for lead right now. It will only take a minute.\u201d",
        "options": [
            "Keep the door closed and call the water department using the number on your bill",
            "Let him in since he has a badge",
            "Let him test only the kitchen sink",
            "Ask to see his badge, then let him in"
        ],
        "correctAnswer": "Keep the door closed and call the water department using the number on your bill",
        "explanation": "A vest and badge are easy to fake. A real utility worker will wait while you check using the number you already have."
    },
    {
        "id": 14,
        "category": "No warning sign",
        "title": "Library hold email",
        "scenario": "You get an email from your public library: \u201cThe book you placed on hold, Remarkably Bright Creatures, is ready at the front desk. We\u2019ll hold it for 7 days.\u201d",
        "options": [
            "Pick up the book as usual",
            "Reply with your library card number to confirm",
            "Report it as a scam",
            "Click unsubscribe to stop library emails"
        ],
        "correctAnswer": "Pick up the book as usual",
        "explanation": "You asked for the book, and the email asks for nothing. That's normal."
    },
    {
        "id": 15,
        "category": "Personal Information Request",
        "title": "Tech support refund call",
        "scenario": "A caller says: \u201cYou overpaid for your computer protection plan and are owed a $300 refund. Please let me connect to your computer so I can send it to your bank.\u201d",
        "options": [
            "Hang up; don\u2019t let a stranger control your computer",
            "Allow access but watch the screen closely",
            "Give your bank login instead of remote access",
            "Ask for a check, and allow access only if they refuse"
        ],
        "correctAnswer": "Hang up; don\u2019t let a stranger control your computer",
        "explanation": "Tech support \"refund\" calls are a known scam. Remote access lets them see your accounts and move your money."
    },
    {
        "id": 16,
        "category": "False Urgency",
        "title": "Friend asks for gift cards",
        "scenario": "A message from your friend\u2019s Facebook account says: \u201cHi! I\u2019m stuck and need a favor right away. Can you buy four $100 gift cards and send me the codes in the next 30 minutes?\u201d",
        "options": [
            "Call your friend on the phone number you know before doing anything",
            "Buy the cards since you know her",
            "Send just one card to help a little",
            "Ask why, then buy them if the reason sounds good"
        ],
        "correctAnswer": "Call your friend on the phone number you know before doing anything",
        "explanation": "Hacked accounts often send rushed gift card requests. The FTC says anyone who demands payment by gift card is always a scammer."
    },
    {
        "id": 17,
        "category": "No warning sign",
        "title": "Letter from your drug plan",
        "scenario": "A letter arrives from the Medicare drug plan you\u2019ve had for years: \u201cAnnual Notice of Change: Your plan\u2019s costs and covered drugs for next year are listed inside. Questions? Call the number on your member ID card.\u201d",
        "options": [
            "Read it, and call the number on your card if you have questions",
            "Call the plan and give your Social Security number to confirm you got it",
            "Throw it out as junk mail",
            "Switch plans right away without reading it"
        ],
        "correctAnswer": "Read it, and call the number on your card if you have questions",
        "explanation": "Plans mail an Annual Notice of Change every fall. This one points you to the number on your own card."
    },
    {
        "id": 18,
        "category": "False Authority",
        "title": "Police call about a grandson",
        "scenario": "A caller says: \u201cI\u2019m Sergeant Mike Davis with the city police. Your grandson was arrested after an accident. His public defender will call you about bail in a few minutes.\u201d",
        "options": [
            "Hang up and call your grandson or his parents on numbers you already have",
            "Wait for the lawyer\u2019s call and arrange bail",
            "Ask for the jail\u2019s address and bring cash",
            "Call back the number that just called you"
        ],
        "correctAnswer": "Hang up and call your grandson or his parents on numbers you already have",
        "explanation": "Scammers pose as police officers and lawyers to make a family emergency sound real. Check with your family directly first."
    },
    {
        "id": 19,
        "category": "Personal Information Request",
        "title": "Facebook quiz",
        "scenario": "A Facebook post from a page you don\u2019t know says: \u201cLet\u2019s get to know each other! Comment with your first car, the street you grew up on and your mother\u2019s maiden name.\u201d",
        "options": [
            "Scroll past without answering",
            "Answer just the first two questions",
            "Answer, but set the post to friends only",
            "Answer honestly since it\u2019s just for fun"
        ],
        "correctAnswer": "Scroll past without answering",
        "explanation": "These are common security questions for banks and online accounts. Posting the answers helps scammers reset your passwords."
    },
    {
        "id": 20,
        "category": "False Urgency",
        "title": "Unpaid toll text",
        "scenario": "You get a text: \u201cE- ZPass Notice: You have an unpaid toll of $4.15. A $50 late fee will be added if not paid within 24 hours. Pay at ezpass- tollpay.com\u201d",
        "options": [
            "Don\u2019t tap the link; check your toll account through the website or number you already know",
            "Pay it since the amount is small",
            "Reply STOP to end the messages",
            "Tap the link just to see if it\u2019s real"
        ],
        "correctAnswer": "Don\u2019t tap the link; check your toll account through the website or number you already know",
        "explanation": "The FTC warns that fake toll texts are going out nationwide. The small amount and the late-fee threat are meant to make you pay without thinking."
    },
    {
        "id": 21,
        "category": "Personal Information Request",
        "title": "Online sweetheart\u2019s request",
        "scenario": "Someone you met on a dating site months ago, but never in person, messages: \u201cMy love, my overseas contract payment is stuck. Can you send me your online banking login so I can deposit it into your account?\u201d",
        "options": [
            "Refuse and stop talking to them",
            "Share the login once and change it afterward",
            "Open a new account just for this",
            "Send money instead of the login"
        ],
        "correctAnswer": "Refuse and stop talking to them",
        "explanation": "Never share your login or send money to someone you've only met online. Using your account to move their money is a common romance scam and can drag you into a crime."
    },
    {
        "id": 22,
        "category": "No warning sign",
        "title": "Daughter\u2019s concert invite",
        "scenario": "Your daughter texts from her usual number: \u201cHi Mom! Lily\u2019s winter concert is Thursday at 6:30 in the school gym. Want us to pick you up at 6?\u201d",
        "options": [
            "Reply and make plans",
            "Ignore it in case it\u2019s a scam",
            "Ask her to send proof it\u2019s really her",
            "Call the school to make sure the concert exists"
        ],
        "correctAnswer": "Reply and make plans",
        "explanation": "It comes from your daughter's usual number, mentions plans you know about, and asks for nothing risky. Not every message needs suspicion."
    },
    {
        "id": 23,
        "category": "False Authority",
        "title": "Amazon purchase call",
        "scenario": "An automated call says: \u201cThis is Amazon. A purchase of an iPhone for $999 was made on your account. Press 1 to speak with an Amazon security agent.\u201d",
        "options": [
            "Hang up and check your orders in the Amazon app or website yourself",
            "Press 1 to cancel the order",
            "Call back the number on your caller ID",
            "Stay on the line for a real person"
        ],
        "correctAnswer": "Hang up and check your orders in the Amazon app or website yourself",
        "explanation": "The FTC warns that calls about suspicious Amazon purchases are a common scam. Check your account directly."
    },
    {
        "id": 24,
        "category": "False Urgency",
        "title": "Medicare plan pressure",
        "scenario": "A caller says: \u201cOpen Enrollment ends today. If you don\u2019t switch to our new Medicare plan in the next hour, you\u2019ll lose your drug coverage.\u201d",
        "options": [
            "Hang up; compare plans yourself at Medicare.gov or 1-800- MEDICARE",
            "Sign up over the phone to keep your coverage",
            "Give your Medicare Number to hold your spot",
            "Ask them to call back tomorrow so you can decide"
        ],
        "correctAnswer": "Hang up; compare plans yourself at Medicare.gov or 1-800- MEDICARE",
        "explanation": "You won't lose coverage for not switching. The FCC advises against joining a plan by phone unless you called Medicare yourself."
    },
    {
        "id": 25,
        "category": "No warning sign",
        "title": "New debit card letter",
        "scenario": "A letter arrives from your credit union: \u201cWe\u2019re upgrading debit cards. Your new card will arrive in a separate envelope. Activate it by calling the number on the sticker on the card.\u201d",
        "options": [
            "Wait for the card and activate it with the number on the card",
            "Call the number in the letter and read them your PIN",
            "Cut up your current card right away",
            "Throw the letter out, since banks don\u2019t mail notices"
        ],
        "correctAnswer": "Wait for the card and activate it with the number on the card",
        "explanation": "Card replacement letters are normal. Using the number on the card itself is the safe way to activate it."
    },
    {
        "id": 26,
        "category": "Personal Information Request",
        "title": "Health fair cheek swab",
        "scenario": "At a free health fair at the mall, a booth offers genetic cancer screening: \u201cJust swab your cheek and show us your Medicare card. We\u2019ll handle the rest, and it\u2019s totally free.\u201d",
        "options": [
            "Politely decline and ask your own doctor whether you need a test",
            "Take the test since Medicare pays",
            "Show the card but don\u2019t let them copy it",
            "Give them your number but keep the card"
        ],
        "correctAnswer": "Politely decline and ask your own doctor whether you need a test",
        "explanation": "Free genetic tests at fairs and over the phone are a known Medicare fraud scheme. Only your doctor should order tests for you."
    },
    {
        "id": 27,
        "category": "False Urgency",
        "title": "Buyer overpaid by check",
        "scenario": "You sold a dresser online. The buyer mailed a $1,200 check instead of $200, then emails: \u201cSo sorry, my mistake! Please deposit it and wire back the extra $1,000 today. My movers need it tonight.\u201d",
        "options": [
            "Don\u2019t send money; return the check or wait for your bank to confirm it\u2019s real",
            "Wire the money once the funds show as available",
            "Send back the extra by gift card instead",
            "Keep the extra as a tip"
        ],
        "correctAnswer": "Don\u2019t send money; return the check or wait for your bank to confirm it\u2019s real",
        "explanation": "A fake check can look like it cleared for days before the bank catches it. The rush is so you send real money before then."
    },
    {
        "id": 28,
        "category": "False Authority",
        "title": "Apple Support call",
        "scenario": "A caller says: \u201cHello, I\u2019m calling from Apple Support. We\u2019ve detected a hacker on your iCloud account. I\u2019ll walk you through securing it.\u201d",
        "options": [
            "Hang up; Apple doesn\u2019t call you about problems you didn\u2019t report",
            "Follow the steps to secure your account",
            "Give your Apple ID so they can check it",
            "Ask for their employee number, then continue"
        ],
        "correctAnswer": "Hang up; Apple doesn\u2019t call you about problems you didn\u2019t report",
        "explanation": "Tech companies don't call out of the blue about hackers. Scammers borrow well- known company names to gain your trust."
    },
    {
        "id": 29,
        "category": "Personal Information Request",
        "title": "Phone survey",
        "scenario": "A caller says: \u201cI\u2019m conducting a senior benefits survey. It only takes two minutes. First, can you confirm your full Social Security number for our records?\u201d",
        "options": [
            "Say no and hang up",
            "Give just the last four digits",
            "Answer the survey but skip that question",
            "Give it, since surveys are confidential"
        ],
        "correctAnswer": "Say no and hang up",
        "explanation": "A survey has no reason to need your Social Security number. Hang up on anyone who opens with that request."
    },
    {
        "id": 30,
        "category": "No warning sign",
        "title": "Neighbor needs a favor",
        "scenario": "Your longtime neighbor texts from her usual number: \u201cHi Joan, I\u2019m at my sister\u2019s this weekend. Could you grab my mail Saturday? The spare key is where it always is.\u201d",
        "options": [
            "Help as usual",
            "Ask her to send her full address to prove it\u2019s her",
            "Ignore it in case her phone was hacked",
            "Call the police to check"
        ],
        "correctAnswer": "Help as usual",
        "explanation": "It comes from a known number, asks for nothing sensitive and refers to an arrangement you already have."
    },
    {
        "id": 31,
        "category": "False Authority",
        "title": "Police charity call",
        "scenario": "A caller says: \u201cI\u2019m calling for the State Troopers Benevolent Fund. Officers are counting on your support this year. Can you pledge $100 by credit card right now?\u201d",
        "options": [
            "Decline; if you want to give, look up the group yourself and donate directly",
            "Give your card number since it\u2019s for police",
            "Pledge $25 instead",
            "Ask them to call back after you check your budget"
        ],
        "correctAnswer": "Decline; if you want to give, look up the group yourself and donate directly",
        "explanation": "Fake charities borrow the names of police and firefighters. Research a charity yourself and give through its official website or by mail."
    },
    {
        "id": 32,
        "category": "False Urgency",
        "title": "Facebook page warning",
        "scenario": "A message in Facebook Messenger says: \u201cYour page will be deleted in 12 hours for copyright violation. Appeal now: fb-support- appeal.com\u201d",
        "options": [
            "Ignore the link and check for notices inside the Facebook app",
            "Click the link and appeal right away",
            "Reply asking what you did wrong",
            "Forward it to your friends to warn them"
        ],
        "correctAnswer": "Ignore the link and check for notices inside the Facebook app",
        "explanation": "A 12-hour deadline pushes you to sign in on a fake page. Real account notices show up inside the app."
    },
    {
        "id": 33,
        "category": "Personal Information Request",
        "title": "Energy rebate call",
        "scenario": "A caller says: \u201cYou qualify for a $200 energy rebate from your power company. To deposit it, I just need your bank routing and account numbers.\u201d",
        "options": [
            "Hang up and call the power company using the number on your bill",
            "Give the account number but not the routing number",
            "Ask them to mail a check and give your address",
            "Give the details since it\u2019s a rebate"
        ],
        "correctAnswer": "Hang up and call the power company using the number on your bill",
        "explanation": "Real rebates show up as a bill credit or a check. \"Free money\" offers are a common way to collect bank details."
    },
    {
        "id": 34,
        "category": "No warning sign",
        "title": "Order shipped",
        "scenario": "You ordered vitamins online yesterday. Today an email from that store says: \u201cYour order #20481 has shipped. Track it any time from the Order History page in your account.\u201d",
        "options": [
            "Nothing to worry about; check tracking by signing in to the store\u2019s website as usual",
            "Reply with your card number to confirm the order",
            "Call your bank to cancel the card",
            "Click every link in the email to be sure"
        ],
        "correctAnswer": "Nothing to worry about; check tracking by signing in to the store\u2019s website as usual",
        "explanation": "It matches an order you placed and asks for nothing. Signing in yourself is the safe way to track it."
    },
    {
        "id": 35,
        "category": "False Authority",
        "title": "Missed jury duty call",
        "scenario": "A caller says: \u201cThis is Deputy Rob Hall with the County Sheriff\u2019s Office. You missed jury duty, and there\u2019s a warrant for your arrest. You can clear it today by paying a bond.\u201d",
        "options": [
            "Hang up and call the court clerk using the number on the court\u2019s official website",
            "Pay the bond so you aren\u2019t arrested",
            "Ask to pay at the station and get directions from him",
            "Give him your date of birth so he can look you up"
        ],
        "correctAnswer": "Hang up and call the court clerk using the number on the court\u2019s official website",
        "explanation": "Officers don't call to collect money for missed jury duty. A real- sounding name and title is how the scam earns your trust."
    },
    {
        "id": 36,
        "category": "False Urgency",
        "title": "Crypto tip from a new friend",
        "scenario": "A woman who first texted you by mistake weeks ago, and has been friendly ever since, writes: \u201cThe crypto platform I showed you is up 30% this week! The bonus window closes tonight, so move your savings in now.\u201d",
        "options": [
            "Don\u2019t invest, and stop replying to her",
            "Move a small amount to test it",
            "Move it all before the window closes",
            "Ask her to show you her own account first"
        ],
        "correctAnswer": "Don\u2019t invest, and stop replying to her",
        "explanation": "A wrong- number friendship that turns into a can't-miss investment is a common scam pattern. The deadline is meant to stop you from asking anyone."
    },
    {
        "id": 37,
        "category": "Personal Information Request",
        "title": "Prescription discount text",
        "scenario": "You get a text: \u201cRx Savings Card: Your prescription discount is active! Reply with your Medicare Number and date of birth to link it to your pharmacy.\u201d",
        "options": [
            "Don\u2019t reply; ask your pharmacist about real discount programs",
            "Reply with just your date of birth",
            "Reply STOP so they stop texting",
            "Reply with both since it saves money"
        ],
        "correctAnswer": "Don\u2019t reply; ask your pharmacist about real discount programs",
        "explanation": "Your Medicare Number shouldn't go to anyone who texts you out of the blue. Your pharmacist can tell you about real savings programs."
    },
    {
        "id": 38,
        "category": "No warning sign",
        "title": "CD maturity letter",
        "scenario": "A letter from your bank says: \u201cYour certificate of deposit matures on March 2. If you want to change how it renews, visit any branch or call the number on your statement.\u201d",
        "options": [
            "Decide what you want, then visit a branch or call the number on your statement",
            "Call a number you found by searching online",
            "Move the money to the account a caller suggested last week",
            "Text your account number to the bank to confirm"
        ],
        "correctAnswer": "Decide what you want, then visit a branch or call the number on your statement",
        "explanation": "It points you to a branch or the number on your statement, both of which you already trust."
    },
    {
        "id": 39,
        "category": "False Urgency",
        "title": "Courier for bail money",
        "scenario": "After a call about your grandson\u2019s arrest, the caller says: \u201cA courier will come to your home in one hour to pick up the $8,000 bail in cash. Put it in an envelope and don\u2019t tell anyone.\u201d",
        "options": [
            "Don\u2019t hand over any cash; call your grandson\u2019s parents and the police",
            "Have the cash ready and meet the courier outside",
            "Ask the courier for ID before handing it over",
            "Give half now and half later"
        ],
        "correctAnswer": "Don\u2019t hand over any cash; call your grandson\u2019s parents and the police",
        "explanation": "No real court sends a courier to your door for bail. The SSA Inspector General warns that real officials never pick up money at your home."
    },
    {
        "id": 40,
        "category": "False Authority",
        "title": "Medicare back brace call",
        "scenario": "A caller says: \u201cHi, I\u2019m calling from Medicare. You\u2019re eligible for a free back brace, and your doctor has already approved it.\u201d",
        "options": [
            "Hang up, and talk to your own doctor if you need a brace",
            "Accept it since your doctor approved it",
            "Ask them to send it without your Medicare Number",
            "Give your Medicare Number so it can ship"
        ],
        "correctAnswer": "Hang up, and talk to your own doctor if you need a brace",
        "explanation": "Medicare doesn't call to offer equipment. Saying your doctor approved it is a trick to lower your guard."
    },
    {
        "id": 41,
        "category": "False Urgency",
        "title": "Package on hold text",
        "scenario": "You get a text: \u201cUSPS: Your package is on hold due to an incomplete address. Update within 12 hours or it will be returned. usps- redelivery- center.com\u201d",
        "options": [
            "Don\u2019t tap the link; check tracking at usps.com if you\u2019re expecting something",
            "Tap the link and update your address",
            "Pay the small fee to release it",
            "Reply with your full address"
        ],
        "correctAnswer": "Don\u2019t tap the link; check tracking at usps.com if you\u2019re expecting something",
        "explanation": "USPS says it doesn't charge for redelivery, and fake delivery texts are common. Look up any tracking number yourself at usps.com."
    },
    {
        "id": 42,
        "category": "False Authority",
        "title": "Letter from the Inspector General",
        "scenario": "A letter with an eagle seal arrives: \u201cSocial Security Administration, Office of the Inspector General. Your benefits are under review. Call Agent Harris at (202) 555-0177 within 3 days.\u201d",
        "options": [
            "Contact Social Security through ssa.gov, not the number in the letter",
            "Call Agent Harris to clear things up",
            "Mail a copy of your Social Security card to the address in the letter",
            "Ignore all mail about Social Security from now on"
        ],
        "correctAnswer": "Contact Social Security through ssa.gov, not the number in the letter",
        "explanation": "The SSA Inspector General warns that scammers send official- looking letters and use real officials' names. Check by contacting Social Security through ssa.gov."
    },
    {
        "id": 43,
        "category": "No warning sign",
        "title": "Pharmacy refill call",
        "scenario": "You get an automated call from your pharmacy: \u201cThis is Greenleaf Pharmacy with a refill reminder. Press 1 to refill your prescription ending in 4417, or call the store.\u201d",
        "options": [
            "Refill it, or call the store number you already have",
            "Press 1 and give your card number to pay ahead",
            "Hang up and report it as a scam",
            "Give your Medicare Number to confirm"
        ],
        "correctAnswer": "Refill it, or call the store number you already have",
        "explanation": "Refill reminders are normal. This one only asks you to confirm a refill, not to share personal details."
    },
    {
        "id": 44,
        "category": "Personal Information Request",
        "title": "Bank security email",
        "scenario": "An email says: \u201cCoastal Trust: We\u2019ve updated our security. Please sign in using the link below and confirm your username, password and debit card PIN.\u201d",
        "options": [
            "Don\u2019t use the link; open your bank\u2019s app or type its web address yourself",
            "Sign in through the link but skip the PIN",
            "Reply with just your username",
            "Call the number in the email to ask about it"
        ],
        "correctAnswer": "Don\u2019t use the link; open your bank\u2019s app or type its web address yourself",
        "explanation": "Banks don't ask for your PIN by email. If you're unsure, go to your bank's app or website on your own."
    },
    {
        "id": 45,
        "category": "False Authority",
        "title": "Call from a doctor",
        "scenario": "A caller says: \u201cThis is Dr. Patel at Mercy Hospital. Your granddaughter was in an accident and needs surgery. We need a $3,000 deposit before we can operate.\u201d",
        "options": [
            "Hang up and call your granddaughter or her parents",
            "Pay the deposit by card over the phone",
            "Ask the doctor for the hospital\u2019s number and call it",
            "Drive to the hospital with cash"
        ],
        "correctAnswer": "Hang up and call your granddaughter or her parents",
        "explanation": "Hospitals don't demand a deposit before emergency surgery, and a doctor's title is easy to fake. Check with family on numbers you already have."
    },
    {
        "id": 46,
        "category": "False Urgency",
        "title": "Frozen card text",
        "scenario": "A text says: \u201cALERT: Your debit card is frozen. Call 1- 866-555-0148 within 30 minutes to avoid permanent closure.\u201d",
        "options": [
            "Call the number on the back of your card, not the one in the text",
            "Call the number in the text right away",
            "Reply with your card number",
            "Try the card at an ATM, then call the number"
        ],
        "correctAnswer": "Call the number on the back of your card, not the one in the text",
        "explanation": "A 30-minute countdown is pressure. The number on your card goes to your real bank."
    },
    {
        "id": 47,
        "category": "Personal Information Request",
        "title": "Doctor\u2019s office update call",
        "scenario": "A caller says: \u201cWe\u2019re updating our patient system. Can you confirm your Social Security number, Medicare Number and the bank you use for copays?\u201d",
        "options": [
            "Hang up and call your doctor\u2019s office at the number you already have",
            "Give the details since it\u2019s your doctor\u2019s office",
            "Give only your Medicare Number",
            "Ask them to call back later, then give it"
        ],
        "correctAnswer": "Hang up and call your doctor\u2019s office at the number you already have",
        "explanation": "Anyone can claim to be your doctor's office. Call back on the number you know before sharing anything."
    },
    {
        "id": 48,
        "category": "No warning sign",
        "title": "Medicare Summary Notice",
        "scenario": "An envelope from Medicare arrives, as one does every few months, listing your recent doctor visits. The first page reads: \u201cMedicare Summary Notice. This is not a bill.\u201d",
        "options": [
            "Read it and check that the visits match care you actually got",
            "Call a number from a flyer you got to discuss it",
            "Throw it out since it\u2019s not a bill",
            "Mail it back with your bank details"
        ],
        "correctAnswer": "Read it and check that the visits match care you actually got",
        "explanation": "Medicare mails these summaries so you can spot charges for care you never got. Reviewing them is one of the best fraud checks there is."
    },
    {
        "id": 49,
        "category": "False Urgency",
        "title": "Romance emergency",
        "scenario": "Your online boyfriend, whom you\u2019ve never met, messages: \u201cBaby, I\u2019m stuck at customs and they\u2019ll arrest me tonight unless I pay a $2,500 release fee. Please wire it in the next two hours.\u201d",
        "options": [
            "Don\u2019t send money, and talk to someone you trust about this relationship",
            "Wire it this once since he\u2019s in trouble",
            "Send half and ask for proof",
            "Buy gift cards instead of wiring"
        ],
        "correctAnswer": "Don\u2019t send money, and talk to someone you trust about this relationship",
        "explanation": "Never send money to someone you've only met online. Sudden emergencies with deadlines are how romance scams usually turn."
    },
    {
        "id": 50,
        "category": "False Authority",
        "title": "FTC agent call",
        "scenario": "After a scary pop-up, a man calls: \u201cI\u2019m Agent Brian Cole with the Federal Trade Commission, badge 7731. Your identity was stolen. I\u2019ll help you protect your money.\u201d",
        "options": [
            "Hang up; the FTC has no agents who call to protect your money",
            "Ask him to email a photo of his badge",
            "Follow his steps to secure your accounts",
            "Give him your bank\u2019s name so he can contact them"
        ],
        "correctAnswer": "Hang up; the FTC has no agents who call to protect your money",
        "explanation": "The FTC says it doesn't have agents, and it will never tell you to move money. Fake badge numbers are part of the act."
    },
    {
        "id": 51,
        "category": "No warning sign",
        "title": "Senior center class",
        "scenario": "A sign on the bulletin board at the senior center you attend says: \u201cDefensive driving class, Tuesday 9 AM to 1 PM. $20, sign up at the front desk.\u201d",
        "options": [
            "Sign up at the desk if you\u2019re interested",
            "Call a number from a flyer someone handed you outside",
            "Give your license number over the phone to reserve",
            "Assume it\u2019s fake and report it"
        ],
        "correctAnswer": "Sign up at the desk if you\u2019re interested",
        "explanation": "A posted event at a place you trust, with in- person sign-up, is about as safe as it gets."
    },
    {
        "id": 52,
        "category": "Personal Information Request",
        "title": "Work-from- home offer",
        "scenario": "An email says: \u201cEarn $500 a week from home as a payment processor! Send a copy of your driver\u2019s license and your bank account details to get started.\u201d",
        "options": [
            "Delete it; real employers don\u2019t ask for this in a first email",
            "Send the license but not the bank details",
            "Reply asking for more information first",
            "Send both since it\u2019s a job"
        ],
        "correctAnswer": "Delete it; real employers don\u2019t ask for this in a first email",
        "explanation": "\"Payment processor\" jobs often use your account to move stolen money. Your license and bank details together are enough to steal your identity."
    },
    {
        "id": 53,
        "category": "False Urgency",
        "title": "Car warranty robocall",
        "scenario": "A robocall says: \u201cThis is your final notice. Your vehicle\u2019s warranty expires today. Press 1 now to speak to a warranty specialist before coverage ends.\u201d",
        "options": [
            "Hang up; check your warranty with your dealer if you\u2019re curious",
            "Press 1 to hear the offer",
            "Press 9 to be removed from the list",
            "Call back the number to ask about it"
        ],
        "correctAnswer": "Hang up; check your warranty with your dealer if you\u2019re curious",
        "explanation": "\"Final notice\" and \"expires today\" are pressure. Pressing any button tells scammers your number works."
    },
    {
        "id": 54,
        "category": "False Authority",
        "title": "Microsoft calling",
        "scenario": "A caller says: \u201cThis is the Microsoft Windows Technical Department. Your computer has been sending us error messages. I\u2019ll show you how to fix it.\u201d",
        "options": [
            "Hang up; Microsoft doesn\u2019t call people about their computers",
            "Turn on the computer and follow his steps",
            "Let him connect but don\u2019t give any money",
            "Ask him to call back when your son is home"
        ],
        "correctAnswer": "Hang up; Microsoft doesn\u2019t call people about their computers",
        "explanation": "Microsoft doesn't watch your computer and call you about errors. Anyone who does is a scammer."
    },
    {
        "id": 55,
        "category": "No warning sign",
        "title": "Benefit letter",
        "scenario": "A letter from Social Security arrives that matches what you see in your my Social Security account online: \u201cYour benefit amount for next year is shown below. You do not need to do anything.\u201d",
        "options": [
            "Keep it with your records; no action is needed",
            "Call a number from a text you got to confirm it",
            "Mail your bank details to update your file",
            "Shred it as a scam"
        ],
        "correctAnswer": "Keep it with your records; no action is needed",
        "explanation": "Social Security mostly reaches you by mail or through your online account. This letter matches your account and asks for nothing."
    },
    {
        "id": 56,
        "category": "Personal Information Request",
        "title": "Lottery win call",
        "scenario": "A caller says: \u201cYou\u2019ve won $250,000 in an international lottery! To release the money, we just need your bank account number and your Social Security number for taxes.\u201d",
        "options": [
            "Hang up; you can\u2019t win a lottery you never entered",
            "Give the bank number but not your Social Security number",
            "Ask them to mail the check",
            "Give the details and pay the taxes from the winnings"
        ],
        "correctAnswer": "Hang up; you can\u2019t win a lottery you never entered",
        "explanation": "Prize scammers use \"taxes\" as an excuse to get your financial details. A real prize doesn't need your bank number to be released."
    },
    {
        "id": 57,
        "category": "False Authority",
        "title": "Medicare rep at the door",
        "scenario": "A man in a polo shirt with a Medicare logo knocks on your door: \u201cI\u2019m a Medicare representative visiting seniors in your area to review your benefits.\u201d",
        "options": [
            "Don\u2019t let him in; Medicare doesn\u2019t visit people at home",
            "Let him in for a quick review",
            "Talk on the porch and show him your card",
            "Take his business card and call the number on it"
        ],
        "correctAnswer": "Don\u2019t let him in; Medicare doesn\u2019t visit people at home",
        "explanation": "Medicare will never visit you at home. A logo on a shirt proves nothing."
    },
    {
        "id": 58,
        "category": "False Urgency",
        "title": "Bitcoin ATM instructions",
        "scenario": "A man who says he\u2019s from your bank has kept you on the phone for an hour. Now he says: \u201cGo to the Bitcoin ATM at the gas station and deposit your cash now. Stay on the phone with me, and don\u2019t tell the cashier what it\u2019s for.\u201d",
        "options": [
            "Hang up and call your bank using the number on your card",
            "Go, but deposit only part of the cash",
            "Stay on the line and follow his instructions",
            "Tell the cashier it\u2019s a gift, as he suggested"
        ],
        "correctAnswer": "Hang up and call your bank using the number on your card",
        "explanation": "The FTC says being told to use a crypto ATM, stay on the phone, or lie to staff are clear signs of a scam. No real bank works this way."
    },
    {
        "id": 59,
        "category": "No warning sign",
        "title": "Church schedule email",
        "scenario": "Your church office emails from its usual address: \u201cThe Christmas Eve service will be at 5 PM and 10 PM. Childcare is available at the early service.\u201d",
        "options": [
            "Nothing to do except plan your evening",
            "Reply with your card number to reserve a seat",
            "Report it to the FTC",
            "Call a number in another email to check"
        ],
        "correctAnswer": "Nothing to do except plan your evening",
        "explanation": "A schedule announcement from a familiar sender that asks for nothing is a normal message."
    },
    {
        "id": 60,
        "category": "Personal Information Request",
        "title": "Friend asks for a code",
        "scenario": "A Facebook friend messages: \u201cHey, I\u2019m trying to get back into my account and sent a code to your phone by mistake. Can you send it to me?\u201d",
        "options": [
            "Don\u2019t send it; that code is for your account",
            "Send it since it\u2019s your friend",
            "Send it and change your password after",
            "Ask her to call you first, then send it"
        ],
        "correctAnswer": "Don\u2019t send it; that code is for your account",
        "explanation": "Codes sent to your phone unlock your accounts. The FTC says anyone who asks for your verification code is a scammer, even when it looks like a friend."
    },
    {
        "id": 61,
        "category": "No warning sign",
        "title": "Payee alert",
        "scenario": "You signed up for bank alerts, and yesterday you added your plumber as a bill payee. Today a text arrives: \u201cCoastal Trust Alert: A new payee, Riverside Plumbing, was added to your account.\u201d",
        "options": [
            "No action needed; it matches what you did",
            "Call a number from a different text to confirm",
            "Reply with your password to approve it",
            "Close your account to be safe"
        ],
        "correctAnswer": "No action needed; it matches what you did",
        "explanation": "Alerts you set up are useful. This one matches something you did and asks for nothing."
    },
    {
        "id": 62,
        "category": "Personal Information Request",
        "title": "Returned Medicare card call",
        "scenario": "A caller says: \u201cYour new Medicare card was returned to us. To resend it, please confirm your full name, address and Medicare Number.\u201d",
        "options": [
            "Hang up; Medicare doesn\u2019t call about cards",
            "Confirm your address but not the number",
            "Give everything so you get the card",
            "Ask them to mail you a form"
        ],
        "correctAnswer": "Hang up; Medicare doesn\u2019t call about cards",
        "explanation": "This is one of the most common Medicare scam lines. If you need a card, request one at Medicare.gov or 1-800- MEDICARE."
    },
    {
        "id": 63,
        "category": "False Urgency",
        "title": "Concert tickets",
        "scenario": "A seller on Facebook writes: \u201cI have two tickets to the sold-out Christmas concert. Three other people want them, so send $160 on Zelle in the next 10 minutes to hold them.\u201d",
        "options": [
            "Pass, and buy tickets only from the venue or a seller you trust",
            "Pay quickly before someone else does",
            "Send half now to hold them",
            "Ask for a photo of the tickets, then pay"
        ],
        "correctAnswer": "Pass, and buy tickets only from the venue or a seller you trust",
        "explanation": "\"Other buyers are waiting\" is an old pressure trick. Zelle payments work like cash and are hard to get back."
    },
    {
        "id": 64,
        "category": "False Authority",
        "title": "Call from the branch manager",
        "scenario": "A caller says: \u201cThis is David, the branch manager at your Main Street branch. Some tellers are under investigation, so please don\u2019t talk to anyone at the branch about your account.\u201d",
        "options": [
            "Hang up, then go to the branch or call the number on your card",
            "Do as he says and avoid the branch",
            "Ask for his direct line and keep in touch",
            "Give him your account number so he can watch it"
        ],
        "correctAnswer": "Hang up, then go to the branch or call the number on your card",
        "explanation": "Telling you not to trust your own bank is how scammers keep you from getting help. The FTC says being told to mislead bank staff is a clear sign of a scam."
    },
    {
        "id": 65,
        "category": "No warning sign",
        "title": "Grandson\u2019s graduation photos",
        "scenario": "Your grandson emails from the address he always uses, with the photos he promised: \u201cHi Grandpa, graduation photos are attached! Thanks again for the card. I\u2019m saving it for books.\u201d",
        "options": [
            "Enjoy the photos and reply",
            "Reply asking him to prove who he is",
            "Forward it to your bank",
            "Delete it without opening it"
        ],
        "correctAnswer": "Enjoy the photos and reply",
        "explanation": "It's from his usual address, has the photos he said he'd send, mentions your card and asks for nothing."
    },
    {
        "id": 66,
        "category": "False Urgency",
        "title": "Webcam threat email",
        "scenario": "An email says: \u201cI recorded you through your webcam. Pay $1,500 in Bitcoin within 48 hours or I will send the video to all your contacts.\u201d",
        "options": [
            "Don\u2019t pay or reply; delete it, and change your email password if it lists an old one",
            "Pay to make it go away",
            "Reply asking for proof",
            "Cover the webcam, then pay"
        ],
        "correctAnswer": "Don\u2019t pay or reply; delete it, and change your email password if it lists an old one",
        "explanation": "These threats go out to thousands of people at once. The deadline is a bluff meant to scare you into paying."
    },
    {
        "id": 67,
        "category": "Personal Information Request",
        "title": "Copycat cousin account",
        "scenario": "You get a friend request from someone with the same name and photo as your cousin, who you\u2019re already friends with. The new account messages: \u201cHi! New account. What\u2019s your phone number and home address so I can send you a card?\u201d",
        "options": [
            "Don\u2019t reply; check with your cousin through her real account or phone",
            "Send your address since it\u2019s family",
            "Accept the request, then decide",
            "Send just your phone number"
        ],
        "correctAnswer": "Don\u2019t reply; check with your cousin through her real account or phone",
        "explanation": "Copycat accounts use real names and photos to fool friends and family. Check with the real person before sharing anything."
    },
    {
        "id": 68,
        "category": "False Authority",
        "title": "Health department text",
        "scenario": "A text says: \u201cDept. of Health: You were exposed to a contagious virus. Tap to schedule free testing and confirm your insurance details.\u201d",
        "options": [
            "Don\u2019t tap; call your doctor or your local health department at a number you look up",
            "Tap to get tested quickly",
            "Reply with your insurance number",
            "Forward it to friends you\u2019ve seen lately"
        ],
        "correctAnswer": "Don\u2019t tap; call your doctor or your local health department at a number you look up",
        "explanation": "Health departments don't text links asking for insurance details. Look up the department's real number yourself."
    },
    {
        "id": 69,
        "category": "No warning sign",
        "title": "Power restored text",
        "scenario": "You signed up for outage alerts from your electric company. A text arrives: \u201cRiverside Electric: Power has been restored in your area. Thank you for your patience.\u201d",
        "options": [
            "Nothing to do; it\u2019s an alert you asked for",
            "Reply with your account number to confirm",
            "Call the number in the text to report it",
            "Unplug everything to be safe"
        ],
        "correctAnswer": "Nothing to do; it\u2019s an alert you asked for",
        "explanation": "It's an alert you signed up for, and it doesn't ask for anything."
    },
    {
        "id": 70,
        "category": "Personal Information Request",
        "title": "Internet provider call",
        "scenario": "A caller says: \u201cI\u2019m calling from your internet provider. Hackers are using your Wi- Fi. Please tell me your router password and download this app so I can fix it.\u201d",
        "options": [
            "Hang up and call your internet provider at the number on your bill",
            "Download the app but keep the password to yourself",
            "Give the password only",
            "Follow the steps since it\u2019s your provider"
        ],
        "correctAnswer": "Hang up and call your internet provider at the number on your bill",
        "explanation": "Remote access apps let strangers control your device. Call the number on your bill if you're worried."
    },
    {
        "id": 71,
        "category": "False Urgency",
        "title": "Heating oil text",
        "scenario": "A text says: \u201cFinal notice: your heating oil delivery is canceled unless you prepay $650 today by Venmo.\u201d",
        "options": [
            "Call your oil company using the number on your last bill",
            "Pay so the house doesn\u2019t get cold",
            "Pay half to hold the delivery",
            "Reply asking for an extension"
        ],
        "correctAnswer": "Call your oil company using the number on your last bill",
        "explanation": "Real companies don't switch you to same- day Venmo prepayment by text. Check with the company directly."
    },
    {
        "id": 72,
        "category": "False Authority",
        "title": "Fake insurance counselor",
        "scenario": "A caller says: \u201cThis is the State Health Insurance Program. We\u2019re helping seniors switch to better plans and need to verify your Medicare Number.\u201d",
        "options": [
            "Hang up; if you want free help, find your state\u2019s program through Medicare.gov and call it yourself",
            "Give your number since it\u2019s a state program",
            "Give it, but ask for their name first",
            "Let them switch you to save money"
        ],
        "correctAnswer": "Hang up; if you want free help, find your state\u2019s program through Medicare.gov and call it yourself",
        "explanation": "The FCC lists your local State Health Insurance Assistance Program as a safe source of help, which is why scammers borrow the name. Reach out to them yourself."
    },
    {
        "id": 73,
        "category": "Personal Information Request",
        "title": "Buyer wants a code",
        "scenario": "You listed a lamp for sale online. A buyer texts: \u201cBefore I come, I want to make sure you\u2019re real. I\u2019m sending you a code. Please read it back to me.\u201d",
        "options": [
            "Don\u2019t share the code; it can be used to set up an account in your name",
            "Share it since they\u2019re buying from you",
            "Ask them to come first, then share it",
            "Share half the code"
        ],
        "correctAnswer": "Don\u2019t share the code; it can be used to set up an account in your name",
        "explanation": "This trick lets scammers tie an account to your phone number. Never share a verification code with anyone."
    },
    {
        "id": 74,
        "category": "No warning sign",
        "title": "Free tax help flyer",
        "scenario": "The library posts a flyer: \u201cFree tax preparation for seniors, Saturdays in February. Bring your ID, Social Security card and tax forms to your appointment. Call the library to book.\u201d",
        "options": [
            "Book through the library and bring your documents to the appointment",
            "Email your Social Security card to the library ahead of time",
            "Give your information to anyone who calls about the flyer",
            "Ignore it, since free help is always a scam"
        ],
        "correctAnswer": "Book through the library and bring your documents to the appointment",
        "explanation": "Real free tax programs ask you to bring documents in person. Booking through a place you trust keeps it safe."
    },
    {
        "id": 75,
        "category": "False Urgency",
        "title": "Interest rate robocall",
        "scenario": "A robocall says: \u201cThis is your final opportunity to lower your credit card interest rate to zero percent. Press 1 now before this offer expires.\u201d",
        "options": [
            "Hang up; call your card company at the number on your card if you want a lower rate",
            "Press 1 to hear the offer",
            "Press 2 to opt out",
            "Stay on the line for a person"
        ],
        "correctAnswer": "Hang up; call your card company at the number on your card if you want a lower rate",
        "explanation": "\"Final opportunity\" robocalls are illegal sales pitches or scams. Pressing any button tells them your number works."
    },
    {
        "id": 76,
        "category": "False Authority",
        "title": "Text from a priest",
        "scenario": "A text from an unknown number says: \u201cThis is Father Michael from St. Anne\u2019s. I\u2019m in a meeting. Can you help me with something for a parishioner? Please reply quickly.\u201d",
        "options": [
            "Call the parish office at the number you already have",
            "Reply to ask what he needs",
            "Buy what he asks and keep the receipts",
            "Ask him to prove it by naming your pew"
        ],
        "correctAnswer": "Call the parish office at the number you already have",
        "explanation": "Scammers pose as clergy because people want to help them. Check with the church's real number before replying."
    },
    {
        "id": 77,
        "category": "Personal Information Request",
        "title": "Retirement account call",
        "scenario": "A caller says: \u201cI\u2019m calling from your 401(k) provider. We need to verify you for security. What\u2019s your username, and what\u2019s the code we just texted you?\u201d",
        "options": [
            "Hang up and call the number on your retirement account statement",
            "Give the username only",
            "Give the code but not the username",
            "Give both so your account stays secure"
        ],
        "correctAnswer": "Hang up and call the number on your retirement account statement",
        "explanation": "No real provider will ask for your login or a verification code on a call it made. The FTC says that's always a scam."
    },
    {
        "id": 78,
        "category": "No warning sign",
        "title": "Hearing aid follow-up",
        "scenario": "The hearing aid office that fitted you last month calls: \u201cHi, this is Clear Sound Hearing. We\u2019re calling to schedule your one-month follow-up. When works for you?\u201d",
        "options": [
            "Schedule the visit; it\u2019s a follow-up you\u2019re expecting",
            "Give your Social Security number to confirm",
            "Hang up, because offices never call",
            "Ask them to email a link to book"
        ],
        "correctAnswer": "Schedule the visit; it\u2019s a follow-up you\u2019re expecting",
        "explanation": "It's a follow-up you expect, from an office you know, asking only about scheduling."
    },
    {
        "id": 79,
        "category": "False Authority",
        "title": "Gas workers at the door",
        "scenario": "Two people in hard hats knock: \u201cGas company. We\u2019re checking for a leak on your street and need to come inside to look at your meter and water heater.\u201d",
        "options": [
            "Keep the door closed and call the gas company at the number on your bill",
            "Let one in while the other waits outside",
            "Let them in because of the hard hats",
            "Ask for ID and let them in if it looks real"
        ],
        "correctAnswer": "Keep the door closed and call the gas company at the number on your bill",
        "explanation": "Impostors pose as utility workers to get inside, sometimes to steal. A real worker will wait while you call. If you ever smell gas, leave the house and call 911."
    },
    {
        "id": 80,
        "category": "False Urgency",
        "title": "Cost-of- living text",
        "scenario": "A text says: \u201cSSA: Your cost- of-living increase will be canceled unless you confirm your details by 5 PM today. ssa- cola- confirm.com\u201d",
        "options": [
            "Ignore it; cost- of-living increases are automatic",
            "Tap the link before 5 PM",
            "Reply with your Social Security number",
            "Call the number shown on that website"
        ],
        "correctAnswer": "Ignore it; cost- of-living increases are automatic",
        "explanation": "Cost-of-living increases happen on their own, and Social Security won't text you threats with links. Check your account by typing ssa.gov yourself."
    },
    {
        "id": 81,
        "category": "Personal Information Request",
        "title": "Call about a late husband\u2019s debt",
        "scenario": "Two weeks after your husband\u2019s funeral, a caller says: \u201cHe had an unpaid debt of $3,800 with our company. If you give me your bank account number, we can settle it today.\u201d",
        "options": [
            "Hang up; ask for the debt in writing and talk to whoever is handling the estate",
            "Pay it to avoid trouble",
            "Give the account number but ask for a receipt",
            "Ask them to call your son instead"
        ],
        "correctAnswer": "Hang up; ask for the debt in writing and talk to whoever is handling the estate",
        "explanation": "Scammers watch obituaries and target grieving families. Don't give bank details on a call like this; ask for written proof first."
    },
    {
        "id": 82,
        "category": "False Authority",
        "title": "IRS final notice letter",
        "scenario": "A letter on official-looking paper says: \u201cInternal Revenue Service, Final Notice. You owe $2,140. Pay by prepaid debit card at the number below to avoid a property lien.\u201d",
        "options": [
            "Check your tax account yourself at IRS.gov",
            "Pay by prepaid card to avoid the lien",
            "Call the number on the letter and pay part",
            "Ignore all IRS letters from now on"
        ],
        "correctAnswer": "Check your tax account yourself at IRS.gov",
        "explanation": "Real tax payments go to the U.S. Treasury, not onto a prepaid card. Look up your balance at IRS.gov before paying anything."
    },
    {
        "id": 83,
        "category": "False Urgency",
        "title": "Gift cards at the register",
        "scenario": "You\u2019re at the store on the phone with a man who says he\u2019s from tech support. He tells you: \u201cBuy five $200 Target gift cards. Stay on the line, and if the cashier asks, say they\u2019re for your grandkids.\u201d",
        "options": [
            "Hang up and tell the cashier what\u2019s happening",
            "Buy the cards and say they\u2019re gifts",
            "Buy fewer cards to limit the risk",
            "Ask the cashier to keep it quiet"
        ],
        "correctAnswer": "Hang up and tell the cashier what\u2019s happening",
        "explanation": "The FTC says anyone who demands payment by gift card is always a scammer, and scammers coach people on what to tell cashiers."
    },
    {
        "id": 84,
        "category": "No warning sign",
        "title": "Trash day change",
        "scenario": "Your neighborhood association emails from its usual address: \u201cReminder: trash pickup moves to Saturday next week because of the holiday.\u201d",
        "options": [
            "Put your trash out Saturday",
            "Reply with your address to confirm",
            "Report it as a scam",
            "Click unsubscribe right away"
        ],
        "correctAnswer": "Put your trash out Saturday",
        "explanation": "An everyday notice with nothing to click or share."
    },
    {
        "id": 85,
        "category": "Personal Information Request",
        "title": "Medicare refund email",
        "scenario": "An email says: \u201cMedicare Refund Center: You were overcharged for Part B. Reply with your Medicare Number and bank details to get $312 back.\u201d",
        "options": [
            "Delete it; check your Medicare account at Medicare.gov if you\u2019re unsure",
            "Reply with your Medicare Number only",
            "Reply with your bank details only",
            "Call the number in the email"
        ],
        "correctAnswer": "Delete it; check your Medicare account at Medicare.gov if you\u2019re unsure",
        "explanation": "Medicare doesn't email to ask for your Medicare Number or bank details."
    },
    {
        "id": 86,
        "category": "No warning sign",
        "title": "Code you asked for",
        "scenario": "You\u2019re signing in to your bank\u2019s website and ask for a code. Seconds later a text arrives: \u201cYour Coastal Trust code is 482913. Don\u2019t share this code with anyone.\u201d",
        "options": [
            "Type the code into the bank\u2019s website where you\u2019re signing in",
            "Forward the code to your daughter to keep",
            "Reply to the text with the code",
            "Ignore it and stop using online banking"
        ],
        "correctAnswer": "Type the code into the bank\u2019s website where you\u2019re signing in",
        "explanation": "You asked for this code and you're entering it yourself. That's exactly how verification codes should work."
    },
    {
        "id": 87,
        "category": "False Authority",
        "title": "Federal agent call",
        "scenario": "A caller says: \u201cThis is Officer Lee with the U.S. Drug Enforcement Administration. A package with drugs was shipped under your name. Your bank accounts will be frozen unless you cooperate.\u201d",
        "options": [
            "Hang up; federal agents don\u2019t call to threaten you or ask about your money",
            "Cooperate to clear your name",
            "Ask for his badge number and keep talking",
            "Move your money before it\u2019s frozen"
        ],
        "correctAnswer": "Hang up; federal agents don\u2019t call to threaten you or ask about your money",
        "explanation": "Posing as federal agents is a common way to frighten people into moving money. The FTC says anyone telling you to move money to protect it is a scammer."
    },
    {
        "id": 88,
        "category": "False Urgency",
        "title": "Free cruise call",
        "scenario": "A caller says: \u201cYou\u2019ve been selected for a free cruise for two! This offer ends when you hang up. Just pay $59 in port fees now.\u201d",
        "options": [
            "Hang up; you shouldn\u2019t have to pay to claim a prize",
            "Pay the fee since the cruise is worth more",
            "Ask them to call back tomorrow",
            "Pay with a card that has a low limit"
        ],
        "correctAnswer": "Hang up; you shouldn\u2019t have to pay to claim a prize",
        "explanation": "An offer that ends when you hang up is designed to stop you from thinking it over. Real prizes don't come with fees."
    },
    {
        "id": 89,
        "category": "Personal Information Request",
        "title": "Fraud alert asking for a PIN",
        "scenario": "A text says: \u201cCoastal Trust Fraud Alert: Did you try a $1,280 purchase at Best Buy? Reply NO, then reply with your card number and PIN to block it.\u201d",
        "options": [
            "Don\u2019t reply; call the number on the back of your card",
            "Reply NO and send the card number only",
            "Reply with everything to block the charge",
            "Call the number that texted you"
        ],
        "correctAnswer": "Don\u2019t reply; call the number on the back of your card",
        "explanation": "Real bank alerts may ask yes or no, but they never ask for your card number or PIN by text."
    },
    {
        "id": 90,
        "category": "No warning sign",
        "title": "Car recall letter",
        "scenario": "A letter from your car\u2019s maker says: \u201cSafety Recall: Your vehicle\u2019s airbag inflator may need to be replaced. Contact your local dealer to schedule a free repair.\u201d",
        "options": [
            "Call your local dealer, using a number you look up, to schedule the free repair",
            "Pay a company that calls offering to fix it for $200",
            "Ignore it since recalls are scams",
            "Give your VIN to a caller who mentions the recall"
        ],
        "correctAnswer": "Call your local dealer, using a number you look up, to schedule the free repair",
        "explanation": "Recall repairs are free and done by dealers. You can also check your car for recalls on the government's NHTSA website."
    },
    {
        "id": 91,
        "category": "False Authority",
        "title": "Medicare text with a link",
        "scenario": "A text says: \u201cMedicare: Your benefits are on hold. Verify your enrollment at medicare- benefits- verify.com to avoid losing coverage.\u201d",
        "options": [
            "Don\u2019t tap the link; Medicare\u2019s real website is Medicare.gov",
            "Tap the link and verify",
            "Reply STOP",
            "Call the number on the website it links to"
        ],
        "correctAnswer": "Don\u2019t tap the link; Medicare\u2019s real website is Medicare.gov",
        "explanation": "Medicare won't text you threats with a link, and its website is Medicare.gov. Call 1-800- MEDICARE if you're worried."
    },
    {
        "id": 92,
        "category": "False Urgency",
        "title": "Roofer at the door",
        "scenario": "After a storm, a man knocks: \u201cYour roof has loose shingles. We have materials left over from a job nearby, but you have to decide now and pay half up front in cash.\u201d",
        "options": [
            "Say no thanks, and get written estimates from local roofers you look up",
            "Pay half since it\u2019s a good deal",
            "Let him start and pay at the end",
            "Pay by check instead of cash"
        ],
        "correctAnswer": "Say no thanks, and get written estimates from local roofers you look up",
        "explanation": "Leftover materials and decide-now pressure are classic home repair scam signs. Real contractors give written estimates."
    },
    {
        "id": 93,
        "category": "No warning sign",
        "title": "Free Medicare counseling",
        "scenario": "A friend suggests your State Health Insurance Assistance Program for free help comparing plans. You find its number on Medicare.gov and call. The counselor says: \u201cI can go over plans with you. It helps to have your list of medications handy.\u201d",
        "options": [
            "Go ahead; you called a free program you found on Medicare.gov",
            "Hang up because they asked about medications",
            "Ask them to call you back from a different number",
            "Refuse to answer any questions"
        ],
        "correctAnswer": "Go ahead; you called a free program you found on Medicare.gov",
        "explanation": "You reached out through the official website, and the FCC lists your local SHIP as a trusted source of help. That's the right way to get advice."
    },
    {
        "id": 94,
        "category": "Personal Information Request",
        "title": "Upload your ID",
        "scenario": "An email says: \u201cYour email account has been compromised. To restore access, upload a photo of your driver\u2019s license and Social Security card.\u201d",
        "options": [
            "Don\u2019t upload anything; reset your password on your email provider\u2019s official website",
            "Upload only the license",
            "Upload both to get back in fast",
            "Reply asking if it\u2019s real"
        ],
        "correctAnswer": "Don\u2019t upload anything; reset your password on your email provider\u2019s official website",
        "explanation": "Your license plus your Social Security card is everything an identity thief needs."
    },
    {
        "id": 95,
        "category": "False Authority",
        "title": "Police on caller ID",
        "scenario": "Caller ID reads Springfield Police. The caller says: \u201cWe arrested someone with your credit card. To protect you, we need to verify your card number and Social Security number.\u201d",
        "options": [
            "Hang up and call the police department\u2019s non- emergency number yourself",
            "Give the card number but not your Social Security number",
            "Give both to help the investigation",
            "Ask the officer to text you his badge number"
        ],
        "correctAnswer": "Hang up and call the police department\u2019s non- emergency number yourself",
        "explanation": "Caller ID can be faked to show a police department. Officers don't call to collect your card or Social Security number."
    },
    {
        "id": 96,
        "category": "False Urgency",
        "title": "Inactive account text",
        "scenario": "A text says: \u201cFinal notice: your savings account is inactive and will be turned over to the state in 24 hours. Call 1- 877-555-0166 to keep it open.\u201d",
        "options": [
            "Call your bank using the number on your statement",
            "Call the number in the text",
            "Withdraw all your savings right away",
            "Reply with your account number"
        ],
        "correctAnswer": "Call your bank using the number on your statement",
        "explanation": "Inactive account rules involve letters over months or years, not a 24-hour text. The deadline is a pressure trick."
    },
    {
        "id": 97,
        "category": "Personal Information Request",
        "title": "Browser update pop-up",
        "scenario": "While you\u2019re online, a pop-up says: \u201cYour browser needs an urgent update. Enter your email address and email password to continue.\u201d",
        "options": [
            "Close the page; update your browser through its own settings",
            "Enter your email but not the password",
            "Enter both to finish the update",
            "Close the pop-up, then enter them on the page behind it"
        ],
        "correctAnswer": "Close the page; update your browser through its own settings",
        "explanation": "Software updates never need your email password. This is a trick to steal your login."
    },
    {
        "id": 98,
        "category": "No warning sign",
        "title": "Granddaughter with the code word",
        "scenario": "Your family agreed on a code word for emergencies. Your granddaughter calls from her usual number: \u201cGrandma, it\u2019s Emma. My car broke down near the mall. The code word is bluebird. Can you pick me up?\u201d",
        "options": [
            "Go help her; it\u2019s her usual number and she knew the family code word",
            "Hang up and refuse to help",
            "Send money instead of picking her up",
            "Ask her to text a photo of her ID first"
        ],
        "correctAnswer": "Go help her; it\u2019s her usual number and she knew the family code word",
        "explanation": "A known number plus your family's code word is a strong check. Picking her up yourself also keeps money out of it."
    },
    {
        "id": 99,
        "category": "False Urgency",
        "title": "Benefits stopping text",
        "scenario": "A text says: \u201cYour Social Security benefits will stop on Friday unless you call 1-888-555-0187 before 5 PM today.\u201d",
        "options": [
            "Don\u2019t call; check your benefits by signing in at ssa.gov or calling the number listed there",
            "Call the number before 5 PM",
            "Reply with your Social Security number",
            "Go withdraw your money from the bank"
        ],
        "correctAnswer": "Don\u2019t call; check your benefits by signing in at ssa.gov or calling the number listed there",
        "explanation": "Social Security doesn't stop benefits by text message. Threats with short deadlines are a top warning sign."
    },
    {
        "id": 100,
        "category": "False Authority",
        "title": "Celebrity investment ad",
        "scenario": "A Facebook ad shows a famous TV news anchor saying: \u201cI made $10,000 a week with this government- approved investment program. Sign up before it\u2019s gone.\u201d",
        "options": [
            "Ignore it; celebrity endorsements in ads are often faked",
            "Sign up with a small amount first",
            "Share it with friends",
            "Click to see if it\u2019s real"
        ],
        "correctAnswer": "Ignore it; celebrity endorsements in ads are often faked",
        "explanation": "Scammers use fake celebrity videos and words like \"government- approved\" to make investments look safe. No real investment guarantees big weekly returns."
    }
];

// ============================================================================
// Case 3: Full 3-Step Investigations (100 total)
// ============================================================================
const case3Challenges = [
    {
        "id": 1,
        "category": "False Authority",
        "sender": "+1 (571) 555-0112",
        "message": "SSA OIG Notice: This is Special Agent Karen Price, badge #SSA-3391. Your SSN is linked to an open case. Reply YES to receive a call from my office.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Don't reply; delete it and report it at ssa.gov/scam",
            "Reply YES to find out about the case",
            "Text back asking for her supervisor's name",
            "Call back the number that texted you"
        ],
        "correctAction": "Don't reply; delete it and report it at ssa.gov/scam",
        "explanation": "Scammers pose as SSA Inspector General agents and add badge numbers to sound real. The OIG says to report Social Security scams at ssa.gov/scam."
    },
    {
        "id": 2,
        "category": "Personal Information Request",
        "sender": "billing@mediplan- support.net",
        "message": "We're updating member files for next year. Please reply with your Medicare Number, date of birth and the last 4 digits of your SSN so your coverage isn't interrupted.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Don't reply; call the number on your plan's member card",
            "Reply with the Medicare Number only",
            "Reply with everything to keep your coverage",
            "Click unsubscribe at the bottom"
        ],
        "correctAction": "Don't reply; call the number on your plan's member card",
        "explanation": "Your plan already has your records. An email asking for your Medicare Number and Social Security digits is phishing."
    },
    {
        "id": 3,
        "category": "No warning sign",
        "sender": "Greenleaf Pharmacy (saved contact)",
        "message": "Greenleaf Pharmacy: The prescription for MARTHA is ready for pickup at 410 Main St. Reply STOP to opt out of texts.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Pick up your prescription as usual",
            "Reply with your date of birth to confirm",
            "Call the number that texted to verify your insurance",
            "Report it as spam"
        ],
        "correctAction": "Pick up your prescription as usual",
        "explanation": "It names your store, matches a refill you ordered and asks for nothing."
    },
    {
        "id": 4,
        "category": "False Urgency",
        "sender": "+1 (863) 555-0199",
        "message": "FINAL WARNING: Your Medicare benefits expire at midnight. Call 1- 866-555-0130 now to renew.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Ignore it; Medicare benefits don't expire by text",
            "Call the number before midnight",
            "Reply asking what to do",
            "Forward it to your doctor's office"
        ],
        "correctAction": "Ignore it; Medicare benefits don't expire by text",
        "explanation": "Midnight deadlines are invented to rush you. If you have a real question, call 1- 800-MEDICARE."
    },
    {
        "id": 5,
        "category": "Personal Information Request",
        "sender": "support@cloudmail -team.com",
        "message": "To keep receiving mail, please confirm your email password at the link below. Mailbox Team",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Don't enter anything; check your account in your email app's settings",
            "Enter your password and change it afterward",
            "Reply with your password instead",
            "Open the link just to see what it says"
        ],
        "correctAction": "Don't enter anything; check your account in your email app's settings",
        "explanation": "Your email provider never needs you to confirm your password through a link in an email."
    },
    {
        "id": 6,
        "category": "False Authority",
        "sender": "alerts@zelle- paymentsecurity.c om",
        "message": "Zelle Security: Your account was used for a fraudulent payment. A Zelle agent will call you to reverse it. Do not contact your bank, as this may delay your refund.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Call your bank yourself using the number on your card",
            "Wait for the Zelle agent's call",
            "Reply with your bank's name",
            "Stay away from your bank as instructed"
        ],
        "correctAction": "Call your bank yourself using the number on your card",
        "explanation": "Telling you not to contact your bank is a huge red flag. A real payment service wants you to talk to your bank."
    },
    {
        "id": 7,
        "category": "No warning sign",
        "sender": "Lakeview Family Medicine (saved contact)",
        "message": "Lakeview Family Medicine: Reminder of your appt with Dr. Patel on Thu at 9:00 AM. Reply C to confirm or call the office to reschedule.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Reply C, or call the office number you know",
            "Ignore it, since offices don't text",
            "Reply with your insurance ID",
            "Call a number you found in a web search"
        ],
        "correctAction": "Reply C, or call the office number you know",
        "explanation": "An appointment reminder that only asks you to confirm is normal."
    },
    {
        "id": 8,
        "category": "False Urgency",
        "sender": "+1 (702) 555-0114",
        "message": "Netflix: Your account is on hold. Update your payment within 2 hours to avoid deactivation: nflx- billing-help.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Open the Netflix app, or type netflix.com yourself, to check",
            "Tap the link and update",
            "Reply STOP",
            "Call your bank to cancel your card"
        ],
        "correctAction": "Open the Netflix app, or type netflix.com yourself, to check",
        "explanation": "The two-hour deadline and the odd web address give it away. Check in the app."
    },
    {
        "id": 9,
        "category": "False Authority",
        "sender": "inspector.hayes@u spis-mailfraud.com",
        "message": "U.S. Postal Inspection Service: A parcel in your name contained illegal substances. Inspector J. Hayes must speak with you before charges are filed.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Don't respond; report it to the Postal Inspection Service at uspis.gov",
            "Call the inspector to explain",
            "Reply with your address so they can check",
            "Give your date of birth to prove the parcel isn't yours"
        ],
        "correctAction": "Don't respond; report it to the Postal Inspection Service at uspis.gov",
        "explanation": "Fake federal inspectors use fear to get you on the phone. Postal- related scams can be reported at uspis.gov."
    },
    {
        "id": 10,
        "category": "No warning sign",
        "sender": "statements@herita gecreditunion.org",
        "message": "Your eStatement for checking ending in 4471 is ready. Sign in to online banking through our app to view it. We'll never ask for your password by email.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "View it by opening the app as you normally do",
            "Reply asking for a paper copy and include your account number",
            "Call a number you found by searching online",
            "Delete it as spam"
        ],
        "correctAction": "View it by opening the app as you normally do",
        "explanation": "It shows only the last four digits and sends you to the app you already use."
    },
    {
        "id": 11,
        "category": "Personal Information Request",
        "sender": "+1 (330) 555-0156",
        "message": "Hi, it's Linda from church! I'm making a birthday list for the bulletin. What's your full date of birth and home address?",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Call Linda or the church office at a number you know before sharing anything",
            "Send your birthday but leave out the year",
            "Send both since it's for church",
            "Ask her which pew you usually sit in"
        ],
        "correctAction": "Call Linda or the church office at a number you know before sharing anything",
        "explanation": "Your full birth date and address help thieves open accounts. A new number using a friend's name is worth checking."
    },
    {
        "id": 12,
        "category": "False Urgency",
        "sender": "+1 (409) 555-0103",
        "message": "Amazon: Your account will be permanently closed in 6 hours due to suspicious activity. Call 1-888- 555-0121 to stop the closure.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Check your account in the Amazon app; don't call the number",
            "Call before the 6 hours are up",
            "Reply with your Amazon email",
            "Place a small order to see if the account still works"
        ],
        "correctAction": "Check your account in the Amazon app; don't call the number",
        "explanation": "Countdown threats are meant to make you call a scammer instead of checking the app."
    },
    {
        "id": 13,
        "category": "No warning sign",
        "sender": "frontdesk@maple woodseniorcenter. org",
        "message": "The bus for the holiday lights tour leaves at 5:30 PM Friday from the front entrance. Dress warmly! Questions? Stop by the front desk.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Plan to be there; nothing else is needed",
            "Reply with your Medicare Number for the trip list",
            "Call a number from another email to confirm",
            "Report it to the FTC"
        ],
        "correctAction": "Plan to be there; nothing else is needed",
        "explanation": "Event details from a place you go, with no request for money or information."
    },
    {
        "id": 14,
        "category": "False Authority",
        "sender": "account-security- noreply@rnicrosoft .com",
        "message": "Microsoft account: Unusual sign-in from a new device in Ohio. If this wasn't you, call Microsoft Support at 1-877-555-0108.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Don't call; check your sign-in activity by going to your Microsoft account yourself",
            "Call the number to secure your account",
            "Reply \"not me\"",
            "Tap the link to see more details"
        ],
        "correctAction": "Don't call; check your sign-in activity by going to your Microsoft account yourself",
        "explanation": "Look closely: \"rnicrosoft\" uses r and n to look like m. CISA warns about look-alike spellings, and real alerts don't ask you to call a number."
    },
    {
        "id": 15,
        "category": "False Urgency",
        "sender": "+1 (520) 555-0161",
        "message": "Grandpa its Noah. Got arrested, need $1500 for bail by 4pm or they move me to county jail. DONT tell mom pls",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Call Noah or his parents on numbers you already have",
            "Send the money before 4 PM",
            "Text back asking where he is",
            "Ask a friend to drive the money over"
        ],
        "correctAction": "Call Noah or his parents on numbers you already have",
        "explanation": "A rushed deadline and a request for secrecy are the heart of the grandparent scam."
    },
    {
        "id": 16,
        "category": "Personal Information Request",
        "sender": "+1 (412) 555-0170",
        "message": "Hi, this is Carol from Heights Library. We're moving to a new card system. Text back your library card PIN and birth date to transfer your account.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Call or visit the library to ask about it",
            "Text the PIN only",
            "Text both to keep your card active",
            "Ignore all library messages from now on"
        ],
        "correctAction": "Call or visit the library to ask about it",
        "explanation": "A library has no reason to collect your PIN by text. A quick call to the real library settles it."
    },
    {
        "id": 17,
        "category": "No warning sign",
        "sender": "USPSInformeddeliv ery@email.informe ddelivery.usps.com",
        "message": "Your Daily Digest: You have 3 mailpieces arriving today. Sign in to Informed Delivery to see images of your mail.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Read it as usual; it's a service you signed up for",
            "Reply with your address to confirm delivery",
            "Pay a fee to see the images",
            "Call a number from a separate text about it"
        ],
        "correctAction": "Read it as usual; it's a service you signed up for",
        "explanation": "It's the daily email from a free service you chose, and it asks for nothing."
    },
    {
        "id": 18,
        "category": "Personal Information Request",
        "sender": "studyteam@heartc are-research.org",
        "message": "Thank you for joining our heart health study. To send your $75 payment, please reply with your bank name, online banking username and password.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Don't reply; if you joined a real study, call the research office at the number they gave you",
            "Reply with your bank name only",
            "Reply with everything to get paid",
            "Ask for a check, then send the login"
        ],
        "correctAction": "Don't reply; if you joined a real study, call the research office at the number they gave you",
        "explanation": "No real study needs your online banking password to pay you."
    },
    {
        "id": 19,
        "category": "False Authority",
        "sender": "officer.diaz@local- pd-warrants.com",
        "message": "This is Officer Diaz, County Police Dept. A warrant was issued in your name for unpaid court fees. Contact me today to arrange payment and avoid arrest.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Call your local police non- emergency number yourself",
            "Contact Officer Diaz to pay",
            "Reply with your case details",
            "Pay by gift card to be safe"
        ],
        "correctAction": "Call your local police non- emergency number yourself",
        "explanation": "Police don't collect fees by email, and the title is there to scare you. Look up the department's number yourself."
    },
    {
        "id": 20,
        "category": "False Urgency",
        "sender": "+1 (469) 555-0144",
        "message": "E-ZPass: Unpaid toll $3.75. Pay today to avoid a $50 late fee and license suspension: ezpass-tolls- pay.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Don't tap; check your toll account at the website or number you already know",
            "Pay it since it's only $3.75",
            "Reply STOP",
            "Tap the link to see if it's real"
        ],
        "correctAction": "Don't tap; check your toll account at the website or number you already know",
        "explanation": "The FTC says to check toll texts through the agency's real website or number, then report and delete them. Forwarding to 7726 (SPAM) helps your carrier block them."
    },
    {
        "id": 21,
        "category": "No warning sign",
        "sender": "Sarah (saved contact)",
        "message": "Hi Mom, landed safe in Denver. I'll call you tonight after dinner. Love you",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Reply and look forward to her call",
            "Call her right away to make sure it's really her",
            "Ask her to send a selfie as proof",
            "Ignore it in case it's a scam"
        ],
        "correctAction": "Reply and look forward to her call",
        "explanation": "It comes from your saved contact, matches her trip and asks for nothing."
    },
    {
        "id": 22,
        "category": "False Urgency",
        "sender": "+1 (848) 555-0119",
        "message": "Garden State Power: Your service will be disconnected in 30 minutes due to a missed payment. Call 1-855-555-0172 to pay now.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Call the number on your actual utility bill",
            "Call the number to pay quickly",
            "Pay by Cash App if they ask",
            "Reply asking for more time"
        ],
        "correctAction": "Call the number on your actual utility bill",
        "explanation": "Same-day shutoff threats by text are a scam pattern. Check with your utility at the number on your bill."
    },
    {
        "id": 23,
        "category": "Personal Information Request",
        "sender": "+1 (213) 555-0181",
        "message": "Amazon Customer Service: To process your refund of $49.99, please reply with the card number you used for the order.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Check your orders and refunds in the Amazon app",
            "Reply with the last 4 digits",
            "Reply with the full number to get the refund",
            "Call the number that texted you"
        ],
        "correctAction": "Check your orders and refunds in the Amazon app",
        "explanation": "Refunds go back to your original payment on their own. No one needs your card number by text."
    },
    {
        "id": 24,
        "category": "False Authority",
        "sender": "notice@ssa-gov- benefits.us",
        "message": "Social Security Administration: Your benefits statement is attached. Open the file to review your updated payment amount.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Don't open the attachment; sign in at ssa.gov by typing the address yourself",
            "Open it to see the change",
            "Forward it to your accountant",
            "Reply asking if it's real"
        ],
        "correctAction": "Don't open the attachment; sign in at ssa.gov by typing the address yourself",
        "explanation": "Real Social Security emails come from .gov addresses and send you to sign in at SSA.gov, not to open attachments."
    },
    {
        "id": 25,
        "category": "False Urgency",
        "sender": "+1 (562) 555-0135",
        "message": "Apple ID: Your account will be locked TODAY. Verify now to keep your photos and contacts: appleid- unlock- now.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Check your Apple ID in your iPhone's Settings",
            "Tap to verify now",
            "Reply with your Apple ID",
            "Restart your phone, then tap the link"
        ],
        "correctAction": "Check your Apple ID in your iPhone's Settings",
        "explanation": "Real account notices appear in your device's settings, not in texts with deadlines."
    },
    {
        "id": 26,
        "category": "No warning sign",
        "sender": "Riverside Electric (saved contact)",
        "message": "Riverside Electric: Planned maintenance in your area Tues 1-3 PM. Power may be out briefly. No action needed.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Plan around it; nothing else is needed",
            "Reply with your account number",
            "Call to pay a reconnection fee",
            "Report it as a scam"
        ],
        "correctAction": "Plan around it; nothing else is needed",
        "explanation": "An alert you signed up for that asks for nothing."
    },
    {
        "id": 27,
        "category": "False Authority",
        "sender": "jury- office@courtnotices- services.com",
        "message": "Clerk of the Superior Court: You failed to report for jury duty. A $1,500 fine has been issued. Contact Deputy Clerk Moore to resolve this before a warrant is issued.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Call the court using the number on its official website",
            "Contact the deputy clerk",
            "Pay the fine online",
            "Reply with your juror number"
        ],
        "correctAction": "Call the court using the number on its official website",
        "explanation": "Courts don't collect jury fines by email. Look up the court yourself."
    },
    {
        "id": 28,
        "category": "Personal Information Request",
        "sender": "+1 (602) 555-0108",
        "message": "Medicare: We are mailing new chip-enabled cards. Reply with your Medicare Number to confirm your mailing address.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Delete it; Medicare doesn't text for your number",
            "Reply with your number",
            "Reply with your address only",
            "Call the number that texted"
        ],
        "correctAction": "Delete it; Medicare doesn't text for your number",
        "explanation": "There are no \"chip\" Medicare cards. Medicare won't contact you uninvited for your Medicare Number."
    },
    {
        "id": 29,
        "category": "False Urgency",
        "sender": "+1 (917) 555-0150",
        "message": "BANK ALERT: $4,860 wire transfer pending. If this wasn't you, call 1-844-555-0179 in the next 15 min to cancel.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Call your bank using the number on your card or statement",
            "Call the number in the text",
            "Reply NO",
            "Rush to an ATM to withdraw your money"
        ],
        "correctAction": "Call your bank using the number on your card or statement",
        "explanation": "The 15- minute clock is meant to make you call scammers. Your card has your bank's real number."
    },
    {
        "id": 30,
        "category": "No warning sign",
        "sender": "billing@valleywater.com",
        "message": "Valley Water Co.: Your November bill of $52.40 is ready. AutoPay will draft on Dec 15. No action is needed.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Nothing to do; it matches your usual bill",
            "Call the number in the email to confirm AutoPay",
            "Reply with your bank account to update it",
            "Pay it again by card"
        ],
        "correctAction": "Nothing to do; it matches your usual bill",
        "explanation": "A normal bill amount from a familiar sender, with no request."
    },
    {
        "id": 31,
        "category": "False Authority",
        "sender": "+1 (240) 555-0166",
        "message": "Federal Reserve Consumer Protection Division: Your accounts have been compromised. Call Agent Wright to secure your funds.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Ignore it; call your bank directly if you're worried",
            "Call Agent Wright",
            "Move your money to be safe",
            "Reply with your bank's name"
        ],
        "correctAction": "Ignore it; call your bank directly if you're worried",
        "explanation": "The Federal Reserve doesn't contact people about their accounts. Anyone offering to \"secure your funds\" is setting up a move-your- money scam."
    },
    {
        "id": 32,
        "category": "Personal Information Request",
        "sender": "hr@greenwoods- recruiting.com",
        "message": "Your resume was selected for a remote data entry job at $28/hr. Please send a photo of your Social Security card and driver's license to begin payroll.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Delete it; you didn't apply, and real employers check ID through proper hiring steps",
            "Send the license only",
            "Ask for an interview first, then send",
            "Send both to start sooner"
        ],
        "correctAction": "Delete it; you didn't apply, and real employers check ID through proper hiring steps",
        "explanation": "Fake job offers collect ID documents to steal identities."
    },
    {
        "id": 33,
        "category": "No warning sign",
        "sender": "Megan (saved contact)",
        "message": "Can you watch the kids Saturday from 2 to 5? Totally fine if not!",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Reply with your answer",
            "Ask her to prove who she is",
            "Ignore it",
            "Report it as spam"
        ],
        "correctAction": "Reply with your answer",
        "explanation": "A known contact with an ordinary request and no pressure."
    },
    {
        "id": 34,
        "category": "False Urgency",
        "sender": "+1 (775) 555-0143",
        "message": "Final notice: your car's extended warranty expires in 24 hrs. Reply 1 to keep coverage or 2 to cancel.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Don't reply; check your warranty paperwork or ask your dealer",
            "Reply 1 to keep coverage",
            "Reply 2 to cancel",
            "Reply STOP"
        ],
        "correctAction": "Don't reply; check your warranty paperwork or ask your dealer",
        "explanation": "Any reply confirms your number is active. Deadline texts like this are sales scams."
    },
    {
        "id": 35,
        "category": "Personal Information Request",
        "sender": "security@paypal- helpcenter.co",
        "message": "We've limited your account. To restore access, upload a photo of your ID and enter your card number and PIN.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Open the PayPal app yourself to check for any notices",
            "Upload the ID only",
            "Enter the card number but not the PIN",
            "Reply asking why"
        ],
        "correctAction": "Open the PayPal app yourself to check for any notices",
        "explanation": "No payment service asks for your PIN. A request for ID plus card details is identity theft."
    },
    {
        "id": 36,
        "category": "False Authority",
        "sender": "+1 (877) 555-0138",
        "message": "IRS Criminal Investigation Div.: You are under investigation for tax evasion. Call 1-877-555- 0138 immediately to avoid arrest.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Ignore it; check your tax account at IRS.gov",
            "Call to explain",
            "Reply with your SSN so they can check",
            "Pay what they ask to stop the case"
        ],
        "correctAction": "Ignore it; check your tax account at IRS.gov",
        "explanation": "The IRS texts only people who opted in, and it doesn't threaten arrest. Its criminal investigators don't demand payment either."
    },
    {
        "id": 37,
        "category": "No warning sign",
        "sender": "Heritage CU (saved contact)",
        "message": "Heritage CU: Purchase of $36.42 at Shop Fresh Market on card ending 4471. Not you? Call the number on the back of your card.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Check it against your recent shopping; if it isn't yours, call the number on your card",
            "Reply with your PIN to approve it",
            "Call a number from a different text",
            "Freeze your card right away"
        ],
        "correctAction": "Check it against your recent shopping; if it isn't yours, call the number on your card",
        "explanation": "This alert sends you to the number on your own card, not to one in the text."
    },
    {
        "id": 38,
        "category": "False Urgency",
        "sender": "+1 (412) 555-0193",
        "message": "Dad, I'm in trouble. Can't talk, phone almost dead. Need you to send $600 by Zelle in the next 20 minutes. I'll explain later.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Call your child on their usual number before doing anything",
            "Send it since it's family",
            "Text back asking what happened",
            "Send $300 now and the rest later"
        ],
        "correctAction": "Call your child on their usual number before doing anything",
        "explanation": "\"Can't talk\" keeps you from hearing the voice, and the 20- minute deadline keeps you from checking."
    },
    {
        "id": 39,
        "category": "Personal Information Request",
        "sender": "+1 (316) 555-0117",
        "message": "Hi! I'm with the county Senior Services office. We're updating records for the holiday meal program. Please text your SSN and Medicare Number.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Call your local senior services office at a number you look up",
            "Text the Medicare Number only",
            "Text both to stay in the program",
            "Reply asking for their name"
        ],
        "correctAction": "Call your local senior services office at a number you look up",
        "explanation": "Meal programs don't collect Social Security and Medicare numbers by text."
    },
    {
        "id": 40,
        "category": "False Authority",
        "sender": "billing@geeksquad- services-invoice.com",
        "message": "Geek Squad: Thank you for renewing your plan for $499.99. If you did not authorize this, call our billing team at 1-888- 555-0145.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Don't call; check your bank or card statement yourself",
            "Call to cancel the charge",
            "Reply \"cancel\"",
            "Let them access your computer to refund you"
        ],
        "correctAction": "Don't call; check your bank or card statement yourself",
        "explanation": "Fake renewal receipts from well- known names lead to tech support refund scams."
    },
    {
        "id": 41,
        "category": "Personal Information Request",
        "sender": "John (dating app)",
        "message": "Sweetheart, my bank account is frozen overseas. Can you give me your online banking login so I can move my funds to you safely?",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Refuse and stop contact; talk to someone you trust",
            "Share it once and change the password",
            "Open a new account for him",
            "Ask for a video call first, then share"
        ],
        "correctAction": "Refuse and stop contact; talk to someone you trust",
        "explanation": "Sharing your login hands over your money, and moving funds for an online romance is a common scam."
    },
    {
        "id": 42,
        "category": "False Authority",
        "sender": "+1 (210) 555-0163",
        "message": "State DMV: Your driver license is flagged for suspension. Avoid penalties by paying outstanding fees: dmv-state- notice.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Check with your state DMV by typing its website address yourself",
            "Pay the fee to avoid suspension",
            "Reply with your license number",
            "Tap to see what you owe"
        ],
        "correctAction": "Check with your state DMV by typing its website address yourself",
        "explanation": "DMVs send notices by mail. Texts that use the DMV's name with odd links are phishing."
    },
    {
        "id": 43,
        "category": "False Urgency",
        "sender": "+1 (646) 555-0129",
        "message": "Your pharmacy order will be CANCELED in 1 hour unless you confirm payment. Confirm: rx- confirm-order.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Call your pharmacy using the number on your prescription label",
            "Tap the link to confirm",
            "Reply YES",
            "Pay by card through the link"
        ],
        "correctAction": "Call your pharmacy using the number on your prescription label",
        "explanation": "Pharmacies don't cancel orders by text with an hour's warning."
    },
    {
        "id": 44,
        "category": "No warning sign",
        "sender": "Clear Sound Hearing (saved contact)",
        "message": "Clear Sound Hearing: Your new hearing aid batteries are ready at the front desk. See you soon!",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Pick them up next time you're out",
            "Reply with your insurance ID",
            "Call the number that texted to pay ahead",
            "Report it as spam"
        ],
        "correctAction": "Pick them up next time you're out",
        "explanation": "A routine message from an office you use, asking for nothing."
    },
    {
        "id": 45,
        "category": "False Authority",
        "sender": "noreply@medicare-gov.help",
        "message": "Medicare.gov: Your plan has been flagged for review. Sign in with your Medicare Number to keep your coverage.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Type Medicare.gov yourself, or call 1-800- MEDICARE",
            "Sign in through the link",
            "Reply with your plan's name",
            "Forward it to a friend for advice"
        ],
        "correctAction": "Type Medicare.gov yourself, or call 1-800- MEDICARE",
        "explanation": "\"medicare- gov.help\" isn't Medicare's website. The real one is Medicare.gov."
    },
    {
        "id": 46,
        "category": "Personal Information Request",
        "sender": "+1 (415) 555-0186",
        "message": "Facebook Security: Someone is trying to access your account. Text back the 6-digit code we just sent to confirm it's you.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Don't share the code; check your account security in the Facebook app",
            "Text back the code",
            "Text only the first three digits",
            "Ask why they need it, then send it"
        ],
        "correctAction": "Don't share the code; check your account security in the Facebook app",
        "explanation": "Sharing the code lets the scammer into your account. The FTC says anyone who asks for it is a scammer."
    },
    {
        "id": 47,
        "category": "No warning sign",
        "sender": "manager@oakridgehoa.org",
        "message": "Snow removal starts at 6 AM tomorrow. Please move cars off the street by then. Thank you!",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Move your car tonight",
            "Reply with your license plate and address",
            "Call a number from a different message",
            "Ignore it in case it's fake"
        ],
        "correctAction": "Move your car tonight",
        "explanation": "An ordinary notice that asks you to do something reasonable and nothing more. A deadline alone doesn't make a message a scam."
    },
    {
        "id": 48,
        "category": "False Urgency",
        "sender": "+1 (504) 555-0102",
        "message": "We tried to deliver your package 3 times. Final attempt today. Pay the $2.99 redelivery fee or it will be returned: fedx-redeliver.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Ignore it; check tracking on the carrier's real website if you're expecting something",
            "Pay the small fee",
            "Reply with your address",
            "Tap the link to check"
        ],
        "correctAction": "Ignore it; check tracking on the carrier's real website if you're expecting something",
        "explanation": "\"fedx\" isn't FedEx, and redelivery fees are a common smishing trick."
    },
    {
        "id": 49,
        "category": "Personal Information Request",
        "sender": "giveaway@supermarket- anniversary.com",
        "message": "Congratulations! You won a $500 grocery card in our anniversary drawing. To claim it, enter your full name, date of birth, SSN and bank account on our claim page.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Delete it; prizes don't require your SSN and bank account",
            "Enter everything except your SSN",
            "Call the number in the email to ask",
            "Enter it all to get the card"
        ],
        "correctAction": "Delete it; prizes don't require your SSN and bank account",
        "explanation": "Asking for your Social Security and bank numbers to \"claim\" a prize is identity theft."
    },
    {
        "id": 50,
        "category": "False Authority",
        "sender": "+1 (202) 555-0115",
        "message": "This is Attorney Robert Klein. Your grandson Michael is in custody. Please call my office at 1-202- 555-0115 about his bail.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Call Michael or his parents on numbers you already have",
            "Call the attorney's office",
            "Reply asking for details",
            "Send money for bail"
        ],
        "correctAction": "Call Michael or his parents on numbers you already have",
        "explanation": "Scammers pose as lawyers to make a grandchild emergency sound official."
    },
    {
        "id": 51,
        "category": "No warning sign",
        "sender": "Greenleaf Pharmacy (saved contact)",
        "message": "Greenleaf Pharmacy: Your flu shot appointment is tomorrow at 11 AM. Bring your insurance card. Reply C to confirm.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Confirm and bring your card",
            "Text your Medicare Number instead",
            "Call a number from a separate email",
            "Cancel because it seems suspicious"
        ],
        "correctAction": "Confirm and bring your card",
        "explanation": "An appointment you booked, with a reminder to bring your card in person."
    },
    {
        "id": 52,
        "category": "False Urgency",
        "sender": "+1 (617) 555-0177",
        "message": "Your Social Security payment is suspended until you verify. Call within 24 hrs or lose your benefits: 1-833-555-0193",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Ignore it; sign in at ssa.gov yourself or call the number listed there",
            "Call within 24 hours",
            "Reply with your SSN",
            "Withdraw your money first"
        ],
        "correctAction": "Ignore it; sign in at ssa.gov yourself or call the number listed there",
        "explanation": "Social Security doesn't threaten your benefits by text with a countdown."
    },
    {
        "id": 53,
        "category": "False Authority",
        "sender": "sgt.lewis@state-police- fundraiser.org",
        "message": "On behalf of the State Police Association, we're asking residents to support fallen officers' families. Please donate today by gift card or wire transfer.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Give only to charities you research yourself, by check or credit card",
            "Donate by gift card",
            "Reply with a pledge",
            "Wire a small amount"
        ],
        "correctAction": "Give only to charities you research yourself, by check or credit card",
        "explanation": "Borrowing police names is a common charity scam, and gift cards and wires are scammer favorites."
    },
    {
        "id": 54,
        "category": "Personal Information Request",
        "sender": "+1 (503) 555-0140",
        "message": "Your Wi-Fi account shows unusual activity. Reply with your router password and account PIN so we can secure it. - Internet Support",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Call your internet provider using the number on your bill",
            "Reply with the PIN only",
            "Reply with both",
            "Restart your router, then reply"
        ],
        "correctAction": "Call your internet provider using the number on your bill",
        "explanation": "Real support teams don't ask for passwords or PINs by text."
    },
    {
        "id": 55,
        "category": "No warning sign",
        "sender": "Dan (saved contact)",
        "message": "Dad, the plumber said he can come Monday at 10. Want me to be there too?",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Reply and make plans",
            "Ask Dan for his birth date to prove it's him",
            "Ignore it",
            "Forward it to the police"
        ],
        "correctAction": "Reply and make plans",
        "explanation": "A known contact with an ordinary plan."
    },
    {
        "id": 56,
        "category": "False Urgency",
        "sender": "+1 (281) 555-0158",
        "message": "ALERT: Your computer has been hacked. Your bank accounts will be emptied tonight unless you call Apple Security at 1-844-555-0136 now.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Don't call; if you're worried, contact your bank at the number on your card",
            "Call Apple Security right away",
            "Turn off your computer, then call",
            "Reply HELP"
        ],
        "correctAction": "Don't call; if you're worried, contact your bank at the number on your card",
        "explanation": "Scary deadlines plus a phone number are the marks of a tech support scam."
    },
    {
        "id": 57,
        "category": "False Authority",
        "sender": "billing@microsoft-office365- invoice.com",
        "message": "Microsoft Office 365: Your annual subscription of $399.99 was charged today. To dispute, call 1-888- 555-0117.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Check your card statement; don't call the number",
            "Call to dispute",
            "Reply \"cancel\"",
            "Click to see the invoice"
        ],
        "correctAction": "Check your card statement; don't call the number",
        "explanation": "A fake receipt from a big name is meant to get you on the phone with scammers."
    },
    {
        "id": 58,
        "category": "No warning sign",
        "sender": "notices@riverbendlibrary.org",
        "message": "Riverbend Library: 2 items are due Thursday. Renew online through your library account or at any desk.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Return or renew them as you normally do",
            "Reply with your card number to renew",
            "Pay a fee through a link in a text",
            "Ignore it"
        ],
        "correctAction": "Return or renew them as you normally do",
        "explanation": "A plain reminder that leaves renewing up to you."
    },
    {
        "id": 59,
        "category": "Personal Information Request",
        "sender": "+1 (720) 555-0171",
        "message": "Medicare Advantage Enrollment: To see if you qualify for $0 premium plans, reply with your Medicare Number and DOB.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Don't reply; compare plans at Medicare.gov",
            "Reply with your DOB only",
            "Reply with both",
            "Reply STOP"
        ],
        "correctAction": "Don't reply; compare plans at Medicare.gov",
        "explanation": "Share your Medicare Number only with doctors and plans you choose."
    },
    {
        "id": 60,
        "category": "False Urgency",
        "sender": "+1 (561) 555-0189",
        "message": "Last chance! Your $1,000 Walmart gift card expires in 10 minutes. Claim now: wm-giftcard- claim.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Delete it",
            "Tap to claim",
            "Forward it to family",
            "Reply YES"
        ],
        "correctAction": "Delete it",
        "explanation": "A gift you never earned and a 10- minute clock are classic bait."
    },
    {
        "id": 61,
        "category": "False Authority",
        "sender": "+1 (202) 555-0110",
        "message": "This is Captain Ray Walsh, U.S. Army, stationed overseas. I came across your profile and would love to get to know you.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Don't reply; be wary of strangers who say they're soldiers serving overseas",
            "Reply politely to be friendly",
            "Send a photo of yourself",
            "Ask for his service number"
        ],
        "correctAction": "Don't reply; be wary of strangers who say they're soldiers serving overseas",
        "explanation": "Romance scammers often pose as soldiers, doctors or engineers abroad, because the title earns trust and explains why they can't meet."
    },
    {
        "id": 62,
        "category": "No warning sign",
        "sender": "Coastal Trust (saved contact)",
        "message": "Coastal Trust: Your sign-in code is 719264. It expires in 10 minutes. We will never call to ask for this code.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "If you just asked for it, enter it on the bank's website yourself, and never read it to anyone",
            "Read it to anyone who calls about it",
            "Reply with the code",
            "Forward it to a family member"
        ],
        "correctAction": "If you just asked for it, enter it on the bank's website yourself, and never read it to anyone",
        "explanation": "A code you requested, entered by you, is how sign-in protection is supposed to work."
    },
    {
        "id": 63,
        "category": "Personal Information Request",
        "sender": "+1 (954) 555-0122",
        "message": "Hi Grandma! I'm filling out a family tree project for school. What's your mother's maiden name and the street you grew up on?",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Call your grandchild on their usual number before answering",
            "Answer since it's for school",
            "Answer just one of the questions",
            "Ask them to email the questions instead"
        ],
        "correctAction": "Call your grandchild on their usual number before answering",
        "explanation": "These are common security question answers. A new number claiming to be family should be checked first."
    },
    {
        "id": 64,
        "category": "False Urgency",
        "sender": "+1 (406) 555-0131",
        "message": "Your Medicare drug plan coverage ends TONIGHT. Call 1- 866-555-0147 to keep your prescriptions covered.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Call the number on your plan member card, or 1-800- MEDICARE",
            "Call the number tonight",
            "Reply to ask what happened",
            "Switch plans online right away"
        ],
        "correctAction": "Call the number on your plan member card, or 1-800- MEDICARE",
        "explanation": "Plans don't end your coverage with a same-day text."
    },
    {
        "id": 65,
        "category": "No warning sign",
        "sender": "member- news@sunrisehealthplan.com",
        "message": "Sunrise Health Plan: Your yearly wellness visit is covered at no cost. Schedule it with your doctor anytime this year.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Schedule a visit with your doctor when it suits you",
            "Reply with your Medicare Number to schedule",
            "Call a number from a pop-up ad",
            "Delete it as a scam"
        ],
        "correctAction": "Schedule a visit with your doctor when it suits you",
        "explanation": "A general reminder from your plan with no request for information."
    },
    {
        "id": 66,
        "category": "False Authority",
        "sender": "+1 (571) 555-0187",
        "message": "FBI: Your SSN has been used for money laundering. Do not tell your bank. Call Special Agent Mark Ellis at 1-571- 555-0187.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Ignore it; the FBI doesn't text people about their cases",
            "Call Agent Ellis",
            "Reply with your SSN",
            "Move your money to be safe"
        ],
        "correctAction": "Ignore it; the FBI doesn't text people about their cases",
        "explanation": "Secrecy and a scary agency name are hallmarks of government impostor scams. The SSA Inspector General lists demands for secrecy as a scam sign."
    },
    {
        "id": 67,
        "category": "False Urgency",
        "sender": "+1 (713) 555-0153",
        "message": "Summit National Bank: Your online banking will be disabled in 1 hour. Re-verify now: summitnatl- secure-verify.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Open your bank's app, or call the number on your card",
            "Tap to re-verify",
            "Reply STOP",
            "Call the number in the next text you get"
        ],
        "correctAction": "Open your bank's app, or call the number on your card",
        "explanation": "Banks don't disable accounts with one-hour text warnings."
    },
    {
        "id": 68,
        "category": "Personal Information Request",
        "sender": "survey@seniorbenefits- checkup.com",
        "message": "You may qualify for up to $3,600 in senior grocery benefits. Enter your SSN, Medicare Number and bank account to check your eligibility.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Delete it; ask your local Area Agency on Aging about real programs",
            "Enter just your SSN",
            "Enter just the bank account",
            "Enter all three to see if you qualify"
        ],
        "correctAction": "Delete it; ask your local Area Agency on Aging about real programs",
        "explanation": "Fake \"senior benefit\" offers are built to collect your identity and bank details."
    },
    {
        "id": 69,
        "category": "No warning sign",
        "sender": "Megan (saved contact)",
        "message": "Mom, the photo book should arrive Thursday. Let me know when it comes!",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Watch for it and reply when it arrives",
            "Ask her to prove it's really her",
            "Call the shipping company to check",
            "Block the number"
        ],
        "correctAction": "Watch for it and reply when it arrives",
        "explanation": "A known contact, expected news, and no request."
    },
    {
        "id": 70,
        "category": "False Authority",
        "sender": "service@apple.com.support- team.net",
        "message": "Apple: Your iCloud has been locked for security reasons. Call Apple Support at 1-855- 555-0114 to unlock it.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Check your Apple ID in your device's Settings",
            "Call the number",
            "Reply with your Apple ID",
            "Click the link"
        ],
        "correctAction": "Check your Apple ID in your device's Settings",
        "explanation": "Read the address from the right: the real domain is \"support- team.net,\" not apple.com. Real security alerts don't ask you to call a number."
    },
    {
        "id": 71,
        "category": "Personal Information Request",
        "sender": "+1 (919) 555-0137",
        "message": "This is your HOA management office. We're switching dues to direct debit. Text your bank routing and account numbers to set it up.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Call your HOA office using the number on your last statement",
            "Text the routing number only",
            "Text both",
            "Ask a neighbor whether they did it"
        ],
        "correctAction": "Call your HOA office using the number on your last statement",
        "explanation": "Bank details by text to a new number is a red flag, even when the reason sounds ordinary."
    },
    {
        "id": 72,
        "category": "False Urgency",
        "sender": "+1 (330) 555-0174",
        "message": "Hi it's Pastor Tom. Urgent - I need 3 Google Play cards for a family in crisis before tonight's service. Can you help ASAP?",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Call your pastor at the church's real number",
            "Buy the cards",
            "Text back asking which family",
            "Buy one card to help"
        ],
        "correctAction": "Call your pastor at the church's real number",
        "explanation": "The FTC says anyone who asks for payment by gift card is always a scammer, and the urgency is the push."
    },
    {
        "id": 73,
        "category": "No warning sign",
        "sender": "frontdesk@brightsmile- dental.com",
        "message": "Bright Smile Dental: We'll be closed Dec 24 to 26. For emergencies, call the after-hours number on our voicemail. Happy holidays!",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Note the closing dates",
            "Reply with your insurance number",
            "Call a number from a text to reschedule",
            "Report it"
        ],
        "correctAction": "Note the closing dates",
        "explanation": "A closing notice that asks for nothing."
    },
    {
        "id": 74,
        "category": "False Authority",
        "sender": "noreply@irs-gov.info",
        "message": "IRS: Your tax refund of $1,284 is ready. Verify your identity to release payment: irs- gov.info/refund",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Check your refund status at IRS.gov by typing the address yourself",
            "Verify through the link",
            "Reply with your SSN",
            "Call the number in the email"
        ],
        "correctAction": "Check your refund status at IRS.gov by typing the address yourself",
        "explanation": "The IRS emails only people who opted in, and its emails come from addresses ending in irs.gov."
    },
    {
        "id": 75,
        "category": "False Urgency",
        "sender": "+1 (602) 555-0196",
        "message": "Your car registration expires TODAY. Renew now to avoid a $200 fine: dmv-renewal- online.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Check the date on your actual registration card or your state DMV website",
            "Renew through the link",
            "Reply RENEW",
            "Call the number on that website"
        ],
        "correctAction": "Check the date on your actual registration card or your state DMV website",
        "explanation": "Renewal notices come by mail well in advance."
    },
    {
        "id": 76,
        "category": "Personal Information Request",
        "sender": "verify@citizens-pension- fund.org",
        "message": "Annual pension verification: Upload a photo of your driver's license and enter your bank login to keep receiving payments.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Call your pension plan using the number on a statement you got in the mail",
            "Upload the license only",
            "Enter the bank login only",
            "Do both before the deadline"
        ],
        "correctAction": "Call your pension plan using the number on a statement you got in the mail",
        "explanation": "No pension plan needs your online banking login."
    },
    {
        "id": 77,
        "category": "False Authority",
        "sender": "+1 (443) 555-0179",
        "message": "CMS Fraud Prevention Unit: Fraudulent claims were billed to your Medicare. Call Investigator Allen to protect your benefits.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Call 1-800- MEDICARE and check your claims yourself",
            "Call Investigator Allen",
            "Reply with your Medicare Number",
            "Ignore all Medicare mail from now on"
        ],
        "correctAction": "Call 1-800- MEDICARE and check your claims yourself",
        "explanation": "Official- sounding units are how scammers lower your guard. Medicare doesn't text you to call investigators."
    },
    {
        "id": 78,
        "category": "No warning sign",
        "sender": "Heritage CU (saved contact)",
        "message": "Heritage CU: Your new debit card was mailed today. Activate it by calling the number on the sticker on the card.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Wait for the card and use the number on its sticker",
            "Reply with your old card number",
            "Call a number from a different text",
            "Cut up your old card right now"
        ],
        "correctAction": "Wait for the card and use the number on its sticker",
        "explanation": "It sends you to the number on the card itself."
    },
    {
        "id": 79,
        "category": "Personal Information Request",
        "sender": "+1 (865) 555-0103",
        "message": "Hi, Dr. Morgan's office here. Our system crashed. Please text your full SSN and insurance ID so we can rebuild your file.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Call your doctor's office at the number you know",
            "Text the insurance ID only",
            "Text both since it's your doctor",
            "Wait until your next visit, then text it"
        ],
        "correctAction": "Call your doctor's office at the number you know",
        "explanation": "Offices confirm your information in person or on their own phone line, not by text from an unknown number."
    },
    {
        "id": 80,
        "category": "False Urgency",
        "sender": "+1 (310) 555-0128",
        "message": "PayPal: Your account was charged $642.18. If this wasn't you, call 1-844-555- 0119 within 1 hour to cancel.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Check your PayPal app or bank statement yourself",
            "Call within the hour",
            "Reply NO",
            "Let them log in to your computer to refund you"
        ],
        "correctAction": "Check your PayPal app or bank statement yourself",
        "explanation": "Fake charge texts lead to remote access refund scams."
    },
    {
        "id": 81,
        "category": "No warning sign",
        "sender": "Maplewood Senior Center (saved contact)",
        "message": "Maplewood Senior Center: Bingo is canceled today because of the snow. Stay safe and warm!",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Stay home and stay warm",
            "Reply with your address",
            "Call to pay a cancellation fee",
            "Report it"
        ],
        "correctAction": "Stay home and stay warm",
        "explanation": "A simple notice with no request."
    },
    {
        "id": 82,
        "category": "False Urgency",
        "sender": "+1 (209) 555-0167",
        "message": "Your home warranty expires tonight! Renew now and save 50%. Offer ends at midnight.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Ignore it; if you have a home warranty, check with the company on your paperwork",
            "Renew now to save",
            "Reply for more information",
            "Call the sender back"
        ],
        "correctAction": "Ignore it; if you have a home warranty, check with the company on your paperwork",
        "explanation": "Midnight discounts are a sales pressure tactic."
    },
    {
        "id": 83,
        "category": "False Authority",
        "sender": "+1 (312) 555-0124",
        "message": "County Clerk of Courts: You are named in a lawsuit. View your court documents: county- courtfiles.com/case",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Call the county clerk's office using a number from the county's official website",
            "Tap to view the documents",
            "Reply asking what the lawsuit is about",
            "Forward it to a lawyer friend"
        ],
        "correctAction": "Call the county clerk's office using a number from the county's official website",
        "explanation": "Using a court's name makes the threat feel official. Lawsuit papers are delivered by mail or in person, not by a text link."
    },
    {
        "id": 84,
        "category": "Personal Information Request",
        "sender": "Jenna (Facebook Marketplace)",
        "message": "Hi! Before I buy your recliner, can you prove you're real by sending me the code Google just texted you?",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Don't share the code; it can be used to hijack your phone number",
            "Send it since she's buying",
            "Send it after she pays",
            "Ask her to send her code first"
        ],
        "correctAction": "Don't share the code; it can be used to hijack your phone number",
        "explanation": "Verification codes are for you only. Sharing one lets scammers set up accounts in your name."
    },
    {
        "id": 85,
        "category": "False Urgency",
        "sender": "+1 (240) 555-0183",
        "message": "Your my Social Security account will be locked in 2 hours due to unusual activity. Unlock now: my-ssa-unlock.com",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Sign in at ssa.gov by typing the address yourself",
            "Tap the link",
            "Reply UNLOCK",
            "Call a number from that website"
        ],
        "correctAction": "Sign in at ssa.gov by typing the address yourself",
        "explanation": "Deadlines and look-alike links are top phishing signs."
    },
    {
        "id": 86,
        "category": "No warning sign",
        "sender": "Sunrise Health Plan (saved contact)",
        "message": "Sunrise Health Plan: Your new member ID card was mailed. Keep using your current card until it arrives.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Watch your mail for the card",
            "Reply with your Medicare Number",
            "Call to pay a card fee",
            "Shred your current card now"
        ],
        "correctAction": "Watch your mail for the card",
        "explanation": "An informational notice that asks for nothing."
    },
    {
        "id": 87,
        "category": "Personal Information Request",
        "sender": "update@medicare- cardservices.com",
        "message": "Medicare is replacing all cards to protect your identity. Reply with your current Medicare Number and SSN so we can issue your new one.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Delete it; you can get a free replacement card at Medicare.gov",
            "Reply with the Medicare Number only",
            "Reply with both",
            "Call the number in the signature"
        ],
        "correctAction": "Delete it; you can get a free replacement card at Medicare.gov",
        "explanation": "Medicare doesn't email to ask for your numbers."
    },
    {
        "id": 88,
        "category": "False Authority",
        "sender": "+1 (708) 555-0154",
        "message": "Hi, this is Lisa, your Medicare benefits coordinator. Medicare assigned me to review your plan. When can I call you?",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Don't reply; Medicare doesn't assign coordinators who reach out uninvited",
            "Schedule a call",
            "Reply with your plan's name",
            "Ask for her license number"
        ],
        "correctAction": "Don't reply; Medicare doesn't assign coordinators who reach out uninvited",
        "explanation": "Medicare won't contact you uninvited, and the FCC warns that callers pose as Medicare advisors."
    },
    {
        "id": 89,
        "category": "No warning sign",
        "sender": "Greenleaf Pharmacy (saved contact)",
        "message": "Greenleaf Pharmacy: One of your medications is out of stock. Please ask the pharmacist about options when you come in.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Talk to the pharmacist in person or call the store",
            "Reply with your insurance ID",
            "Order from a link in another text",
            "Ignore it"
        ],
        "correctAction": "Talk to the pharmacist in person or call the store",
        "explanation": "A routine store message with no request."
    },
    {
        "id": 90,
        "category": "False Urgency",
        "sender": "+1 (505) 555-0112",
        "message": "Grandma its me Ava!! Lost my wallet in Mexico, hotel says pay $400 in 1 hour or they call police. Plz send by Cash App!!",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Call Ava or her parents on numbers you already have",
            "Send the money now",
            "Text back asking which hotel",
            "Send half now"
        ],
        "correctAction": "Call Ava or her parents on numbers you already have",
        "explanation": "A family emergency with a one- hour deadline is the classic setup."
    },
    {
        "id": 91,
        "category": "Personal Information Request",
        "sender": "rewards@cardpoints- redeem.com",
        "message": "Your 82,000 reward points expire Friday! Log in with your card number, expiration date and security code to redeem them.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Check your points through your card's app or the number on the card",
            "Log in through the link",
            "Enter only the card number",
            "Call the number in the email"
        ],
        "correctAction": "Check your points through your card's app or the number on the card",
        "explanation": "Real rewards programs never ask you to enter full card details from an email link."
    },
    {
        "id": 92,
        "category": "False Authority",
        "sender": "alerts@summitnational.verify- alerts.com",
        "message": "Summit National Bank: We detected suspicious sign-in attempts. Our fraud team will call you shortly. Please have your card ready.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Call the number on your card yourself; don't wait for their call",
            "Wait for the call with your card ready",
            "Reply YES",
            "Click to secure your account"
        ],
        "correctAction": "Call the number on your card yourself; don't wait for their call",
        "explanation": "Read the address from the right: the real domain is \"verify- alerts.com.\" Scammers set up the call ahead of time so you'll trust it."
    },
    {
        "id": 93,
        "category": "False Urgency",
        "sender": "+1 (863) 555-0141",
        "message": "Medicare: You have 24 hrs to claim your free diabetic supplies before this benefit expires. Call 1-877-555-0149.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Ignore it; talk to your doctor about any supplies you need",
            "Call to claim before it expires",
            "Reply YES",
            "Give your doctor's name"
        ],
        "correctAction": "Ignore it; talk to your doctor about any supplies you need",
        "explanation": "Free supply offers with deadlines are a Medicare fraud tactic."
    },
    {
        "id": 94,
        "category": "No warning sign",
        "sender": "Tom, neighbor (saved contact)",
        "message": "Hey, I'm heading to the hardware store. Need anything?",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Reply as you normally would",
            "Ask him to prove it's really him",
            "Ignore it",
            "Report it as spam"
        ],
        "correctAction": "Reply as you normally would",
        "explanation": "An ordinary message from someone you know."
    },
    {
        "id": 95,
        "category": "False Authority",
        "sender": "+1 (202) 555-0172",
        "message": "Federal Trade Commission: You are owed a $612 refund. An FTC agent will call to process it. Have your bank information ready.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Ignore it; real FTC refunds are listed at ftc.gov/refunds",
            "Wait for the agent's call",
            "Reply with your bank's name",
            "Pay the processing fee they mention"
        ],
        "correctAction": "Ignore it; real FTC refunds are listed at ftc.gov/refunds",
        "explanation": "The FTC has no agents, and it won't call to collect your bank information."
    },
    {
        "id": 96,
        "category": "Personal Information Request",
        "sender": "+1 (509) 555-0160",
        "message": "Hi, I'm with the gas company. We're offering free smart thermostats to seniors. Reply with your account number and date of birth to schedule installation.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Call your gas company using the number on your bill",
            "Reply with your account number only",
            "Reply with both",
            "Ask a neighbor if they got one"
        ],
        "correctAction": "Call your gas company using the number on your bill",
        "explanation": "Your utility already knows your account. A text asking for it along with your birth date is a red flag."
    },
    {
        "id": 97,
        "category": "No warning sign",
        "sender": "Riverbend Library (saved contact)",
        "message": "Riverbend Library: Free class on using your smartphone, Wed 2 PM, Room B. No sign-up needed.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Legitimate",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "No warning sign",
        "actionOptions": [
            "Go if you're interested",
            "Reply with your card number to reserve",
            "Pay through a link",
            "Ignore it as a scam"
        ],
        "correctAction": "Go if you're interested",
        "explanation": "A free class with nothing to sign or pay."
    },
    {
        "id": 98,
        "category": "False Urgency",
        "sender": "+1 (602) 555-0165",
        "message": "WARNING: Your Microsoft license has expired. Your files will be deleted in 3 hours. Call 1-888- 555-0161 for immediate help.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Urgency",
        "actionOptions": [
            "Ignore it; check your software through your computer's settings or with someone you trust",
            "Call for help",
            "Reply STOP",
            "Restart your computer, then call"
        ],
        "correctAction": "Ignore it; check your software through your computer's settings or with someone you trust",
        "explanation": "Deletion threats with a phone number are tech support scams. The FTC says real security warnings never ask you to call."
    },
    {
        "id": 99,
        "category": "False Authority",
        "sender": "concierge@pch-sweepstakes- office.com",
        "message": "Publishers Clearing House Prize Patrol: You're our $5,000-a- week winner! Our Director will call you to arrange the award presentation.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "False Authority",
        "actionOptions": [
            "Ignore it; you can't win a contest you never entered",
            "Wait for the director's call",
            "Reply to accept",
            "Pay the processing fee they mention later"
        ],
        "correctAction": "Ignore it; you can't win a contest you never entered",
        "explanation": "Big brand names make prize scams believable. Real prize winners don't pay fees to collect."
    },
    {
        "id": 100,
        "category": "Personal Information Request",
        "sender": "+1 (845) 555-0118",
        "message": "Hi Grandpa, it's Liam, new number! Can you send me your bank login? I want to send you money for your birthday.",
        "options": [
            "Scam",
            "Legitimate"
        ],
        "correctAnswer": "Scam",
        "clueOptions": [
            "False Authority",
            "False Urgency",
            "Personal Information Request",
            "No warning sign"
        ],
        "correctClue": "Personal Information Request",
        "actionOptions": [
            "Call Liam on his old number; never share your bank login",
            "Send the login since it's family",
            "Send the username only",
            "Send the login, then change your password tomorrow"
        ],
        "correctAction": "Call Liam on his old number; never share your bank login",
        "explanation": "No one needs your login to send you money."
    }
];
