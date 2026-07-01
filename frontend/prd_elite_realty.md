# Product Requirement Document (PRD)
## Elite Realty Platinum - AI-Powered Real Estate Portal

---

## 1. Executive Summary & Project Goals
**Elite Realty Platinum** is a premium real estate agency operating in Delhi NCR (India) and Miami, FL (USA). 
This project aims to replace a simple HTML lead capture form with a state-of-the-art, luxury real estate web portal. The core differentiator of this website is its deep integration with **Vapi.ai Voice Agents** (Sarah and Ridhima) and an **n8n Automation Backend**.

### High-Level Workflow:
1. **User Interaction:** A visitor browses luxury listings.
2. **AI Engagement:** The user requests an "Instant AI Consultation" or schedules a viewing via an overlay or a listing detail form.
3. **Outbound Trigger:** The React frontend makes a direct POST request to the **Vapi.ai** API (passing `lead_name`, `phone_number`, and `property_address`).
4. **Voice Call:** The Vapi.ai voice agent (Sarah or Ridhima) instantly dials the user's phone. During the call, the agent answers specific property questions using the RAG knowledge base.
5. **Call Resolution (n8n Webhook):** When the call finishes, Vapi.ai triggers an n8n webhook.
6. **Data Logging & Alerts:** The n8n workflow parses the call metadata, appends a new lead row to **Google Sheets**, and triggers a **Gmail/WhatsApp** notification to the human real estate agent.

---

## 2. Design System & Brand Aesthetics (Lovable Instructions)
To achieve a "wow" factor, the website must look highly premium and modern. The design should utilize:
- **Color Palette:**
  - **Primary:** Deep Luxury Purple / Violet (`#8b5cf6`, `#7c3aed`)
  - **Secondary:** Sky Blue / Aqua (`#38bdf8`)
  - **Background:** Slate / Dark Blue-Grey (`#0f172a`, `#0b0f19`)
  - **Card Background:** Semi-transparent slate (`rgba(30, 41, 59, 0.7)`) with glassmorphism blur.
- **Styling Details:**
  - **Glassmorphism:** Use `backdrop-filter: blur(16px)` and thin borders `border: 1px solid rgba(255, 255, 255, 0.1)`.
  - **Gradients:** Text gradients for headings and button backgrounds (e.g., `linear-gradient(135deg, #8b5cf6 0%, #38bdf8 100%)`).
  - **Typography:** Modern clean sans-serif like **Inter** and **Outfit** from Google Fonts.
  - **Transitions:** Smooth hover transitions on cards, buttons, and form inputs (e.g., `transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`).

---

## 3. Sitemap & Page Structure

### Page 1: Homepage (`/`)
- **Luxury Hero Section:**
  - Ambient glowing background blobs.
  - Captivating copy: *"Find Your Dream Home. Discussed Instantly with AI."*
  - **Universal Search & Filter Bar:** Filters for Location (Delhi NCR vs. Miami), Budget range, BHK/Type, and Search Query.
- **Featured Listings Carousel/Grid:**
  - Interactive cards highlighting top properties (The Oasis Condos, Golf Course Road Villas, Noida Sector 150 Sports Township).
  - Quick Action button on each card: *"Request Call About This Property"* (opens the callback modal with property info pre-filled).
- **Meet the AI Agents Section:**
  - Split cards showing our two virtual specialists:
    1. **Ridhima (Delhi NCR Specialist):** Fluent in regional parameters, ready-to-move premiums, Dwarka Expressway, RERA details, and bank partner rates.
    2. **Sarah (Miami Specialist):** Warm and concise leasing agent, specializes in condos, townhouses, and rental policies.
  - Real-time "Agent Status" badge (e.g., "🟢 Online - Instant Callback Ready").
- **Delhi NCR & Miami Infrastructure Insights Grid:**
  - Cards summarizing key regional growth factors (Jewar Airport upcoming in 2025-26, Dwarka Expressway operational status, Noida Metro extensions).
- **Trust & Credibility Row:**
  - Stats: *2,400+ Transactions*, *100% RERA Registered Properties*, *Partner Banks (SBI, HDFC, ICICI, etc.)*.

### Page 2: Properties Catalog (`/properties`)
- **Interactive Filtering Sidebar:**
  - Search by keywords.
  - Location checkbox groups: Delhi NCR (Dwarka Expressway, Golf Course Ext Road, Noida, Greater Noida West) and Miami (Miami Beach, Coconut Grove, Lincoln Blvd).
  - Price Range slider (supporting Indian Rupees in Crores/Lakhs and US Dollars).
  - Property status filters: *Ready-to-move*, *Under Construction*.
- **Grid Layout with View Switcher:**
  - Cards displaying high-quality property pictures, developer brand, RERA numbers, key specs (SQFT, BHK, Price), and buttons for *"View Details"* and *"Call Me Instantly"*.

### Page 3: Property Detail Page (`/properties/:id`)
- **Media Gallery:** Beautiful grid layout of interior and exterior photos.
- **Listing Summary Header:** Price, Location badge, and RERA registration verification marker.
- **Split Detail Layout:**
  - **Left Column:** 
    - Description, key amenities (Rooftop Pool, Vastu Compliant, Gated Security, etc.).
    - Local Infrastructure Catalysts: Explains why this micro-market is appreciating (e.g., IGI Airport proximity, nearby metro stations).
    - **Partner Bank Loan Calculator:** Dynamic calculator where users can select bank partners (SBI at 8.50%, HDFC at 8.75%, etc.) and calculate monthly EMIs based on their down payment.
  - **Right Column (Sticky Callback Console):**
    - High-conversion form titled *"Speak to AI Agent About [Property Name]"*.
    - Fields: *Full Name*, *Phone Number (with country code dropdown)*, and *Preferred Time (Instant or Scheduled)*.
    - Submit Button: *"Call My Phone Now"* (initiates the outbound Vapi call passing the specific property address as metadata).

### Page 4: Lead & Call Log Dashboard (`/dashboard`)
*Designed to demonstrate the end-to-end integration and provide transparency for testing.*
- **Lead Metrics:** Total Calls Triggered, Successful Connections, Scheduled Appointments, Average Call Duration.
- **Live Call Log Table:**
  - Columns: *Date/Time*, *Lead Name*, *Phone Number*, *Property Interest*, *Call Duration*, and *Status* (e.g., Connected, Contacted, Scheduled, Busy).
  - Visual indicators representing webhook status updates.
- **Workflow Visualizer:** A clean visual schematic showing how the current step fits into the Vapi ➔ n8n ➔ Google Sheets flow.

---

## 4. Technical Integration & API Specifications

To ensure Lovable builds the app with integration-ready code, the following JSON schemas and API structures must be handled by the frontend.

### A. Vapi.ai Outbound Call Trigger
When a user submits a callback request, the React frontend makes the following POST request:

**Endpoint:** `https://api.vapi.ai/call/phone`  
**Headers:**
- `Content-Type: application/json`
- `Authorization: Bearer <Vapi_API_Key>` (configured in project settings)

**Body Payload:**
```json
{
  "phoneNumberId": "3cdda61f-47d7-4790-9776-0b1638aae437",
  "assistantId": "aec127e2-6879-47df-b9f1-dc2d724bfc4e",
  "customer": {
    "number": "+919999999999",
    "name": "Jane Doe"
  },
  "assistantOverrides": {
    "variableValues": {
      "property_address": "The Oasis Condos, 123 Main St, Miami, FL",
      "lead_name": "Jane Doe"
    }
  }
}
```

### B. n8n Post-Call Webhook Workflow
The n8n trigger is configured as an HTTP POST Webhook at:  
`https://<n8n-instance-url>/webhook/vapi-call` (or path `vapi-call`)

When the call completes, Vapi triggers this webhook with a payload containing the call analysis. The n8n JSON output appends the following columns to the **Google Sheet CRM**:
1. **Date:** `{{ new Date().toLocaleDateString('en-IN') }}`
2. **Lead Name:** `{{ $json.body.message.call.assistantOverrides?.variableValues?.lead_name }}`
3. **Phone:** `{{ $json.body.message.call.customer?.number }}`
4. **Property Interest:** `{{ $json.body.message.call.assistantOverrides?.variableValues?.property_address }}`
5. **Call Duration (sec):** `{{ $json.body.message.durationSeconds }}`
6. **Status:** `Contacted`

---

## 5. Seed Database Schema (Properties Data)
The catalog must be seeded with properties derived directly from our knowledge bases:

| ID | Title | Address / Location | Region | Price | Type | RERA Number | Key Catalyst | Developer |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **The Oasis Condos** | 123 Main St, Miami, FL | Miami | $3,200/mo | 2 BHK Condo | N/A | Rooftop pool, Miami Beach proximity | Miami Luxury Dev |
| 2 | **The Downtown Lofts** | 888 Lincoln Blvd, Miami, FL | Miami | $2,100/mo | Studio | N/A | High rental yield, transit walking access | Lincoln Group |
| 3 | **Sunset Villas** | 45 Ocean Drive, Miami Beach, FL | Miami | $5,500/mo | 3 BHK Townhouse | N/A | Ocean view, private garage & backyard | Coastline Luxury |
| 4 | **Platinum Residency** | Sector 109, Dwarka Expressway, Gurgaon | Delhi NCR | ₹1.8 Cr - 3.2 Cr | 3/4 BHK Premium | HARERA/GGM/502/2024 | Metro Sec 101, IGI Airport under 20 mins | Sobha / M3M |
| 5 | **Sports City Greens** | Sector 150, Noida | Delhi NCR | ₹1.4 Cr - 2.4 Cr | 2/3 BHK Premium | UPRERAPRJ90432 | 25%+ dedicated green zone, sports township | ATS / Gaurs |
| 6 | **Capital Heights** | Golf Course Ext Road, Gurgaon | Delhi NCR | ₹2.2 Cr - 4.5 Cr | Luxury Villa | HARERA/GGM/418/2023 | Premium school belt, Delhi-Mumbai expressway | DLF / Emaar |

---

## 6. Guidelines for Lovable Generator Code
When generating this application in Lovable:
1. **Component Modularization:** Separate components for the Search Filter sidebar, Property Cards, Callback Widget, and Dashboard.
2. **Environment Variables:** Put the Vapi Key (`VAPI_API_KEY`), Vapi Phone Number ID (`VAPI_PHONE_NUMBER_ID`), and Vapi Assistant IDs in a secure configuration or state management so they can be changed without modifying multiple page files.
3. **State Management:** Keep a global state or React Context for lead lists/call logs on the mock Dashboard, allowing users to see call logs populate immediately upon submitting the callback form.
4. **Form Validation:** Implement strict E.164 phone validation (e.g. +1 for US, +91 for India) on the callback form to prevent Vapi API outbound request errors.
5. **Interactive UI micro-interactions:**
   - Dialing simulation with ringing sound optional or pulses.
   - Status indicators on dashboard updating live after "Call Now" form completes submitting.

---
*This PRD serves as the master blueprint for the Elite Realty Platinum portal. Once code is generated and cloned, we will finalize backend endpoint hookups and credentials.*
