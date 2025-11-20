# Node.js Postback & Dashboard

This project creates a simple Node.js postback endpoint that saves received data to a JSON file and displays it on a dashboard using shadcn/ui.

## Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Run the development server:**
    ```bash
    npm run dev
    ```

3.  **Open the dashboard:**
    Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## Postman Instructions

To send data to the postback endpoint using Postman:

1.  **Create a new Request**:
    *   Click the "+" button to open a new tab.

2.  **Set Request Type**:
    *   Change the request method from `GET` to **`POST`**.

3.  **Set URL**:
    *   Enter the URL: `http://localhost:3000/api/postback`

4.  **Set Body**:
    *   Go to the **"Body"** tab.
    *   Select **"raw"**.
    *   Select **"JSON"** from the dropdown (it usually says "Text" by default).

5.  **Enter Data**:
    *   Paste a JSON object with whatever parameters you want to save. For example:
        ```json
        {
            "name": "John Doe",
            "email": "john@example.com",
            "phone": "123-456-7890",
            "source": "facebook_ads",
            "interested_product": "Premium Plan"
        }
        ```

6.  **Send**:
    *   Click the **"Send"** button.
    *   You should receive a `201 Created` response with:
        ```json
        {
            "success": true,
            "message": "Lead saved successfully",
            "data": { ... }
        }
        ```

7.  **Verify**:
    *   Refresh the dashboard at [http://localhost:3000](http://localhost:3000) to see your new entry.
