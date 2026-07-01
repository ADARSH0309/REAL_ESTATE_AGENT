# 🚀 Millis AI Integration Guide

This guide provides the exact step-by-step process for integrating your HTML lead form with **Millis AI** for outbound voice agents. 

Millis AI has dedicated endpoints designed specifically for triggering outbound calls with dynamic metadata (like the user's name and property of interest).

---

## Step 1: Create Your Millis AI Agent
1. Go to the [Millis AI Dashboard](https://millis.ai) and sign up/log in.
2. Click **Create Agent**.
3. Set the agent's name (e.g., "Sarah - Leasing Agent").
4. Under the **Prompt / System Instructions**, define the agent's behavior:
   > "You are Sarah, a leasing agent for Elite Realty. You are calling a new lead who just requested a call from our website. Their name is {{lead_name}} and they are interested in the property located at {{property_address}}. Ask them what time works best for a viewing and confirm their budget."
   _Note: The `{{lead_name}}` and `{{property_address}}` variables will be automatically filled using the metadata we pass in the API request._
5. **Add Knowledge**: Upload the `sample_knowledge_base.txt` file (included in this folder) to the agent's knowledge base section. This guarantees the AI only uses real facts about your properties.

## Step 2: Establish Your API Credentials
You need two pieces of information from the Millis AI dashboard:
1. **API Key**: Go to Settings > API Keys to generate a new key.
2. **Agent ID**: You can find this on the specific Agent's configuration page (usually in the URL or the Agent Settings panel).

## Step 3: Integrating the HTML Form
Currently, the `index.html` file in your folder includes a *mock* delay to show the demo UI. To make it truly initiate a call, you must activate the API logic.

Open `index.html` and locate the `try` block inside the `callForm` event listener. Adjust the code to point to Millis:

```javascript
// Example Millis AI API request:
const response = await fetch('https://api-west.millis.ai/start_outbound_call', {
    method: 'POST',
    headers: { 
        'Content-Type': 'application/json',
        'Authorization': 'Bearer YOUR_MILLIS_API_KEY_HERE' 
    },
    body: JSON.stringify({
        phone_number: phoneInput, // The target phone number from the form
        agent_id: "YOUR_MILLIS_AGENT_ID_HERE", 
        // Metadata allows you to pass context to the AI about this specific call!
        metadata: {
            lead_name: nameInput,
            property_address: addressInput
        }
    })
});

if(!response.ok) throw new Error('API Request Failed');
```

**Security Warning for Production**: For a local demo, putting your API key in the HTML is fine. However, before publishing this website to the public, you **MUST** move this `fetch` call to a backend server (like Node.js or Make.com) so that your Millis API Key is not exposed in the browser.

## Step 4: Adding Function Calling / Tools (Booking Appointments)
To allow the Millis AI agent to book actual appointments:
1. Inside the Millis AI dashboard, go to the **Tools/Functions** section.
2. Create a new Tool called `book_appointment`.
3. Provide the structure (parameters: `date`, `time`, `lead_name`).
4. Set the **Webhook URL** for this function to point to a **Make.com** or **Zapier** webhook URL.
5. In Make.com, catch that webhook, and connect it to a module for **Google Calendar** or **Calendly** to officially create the calendar event. 

## Step 5: Test It Out!
1. Open the `index.html` file in your browser.
2. Fill out your actual name, a proper address, and your personal phone number.
3. Click "Request AI Call". Your phone should ring in a few seconds with the custom Millis AI agent!
