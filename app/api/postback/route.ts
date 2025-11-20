import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'leads.json');

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Add timestamp and an ID
    const newEntry = {
      id: Date.now().toString(), // Simple ID generation
      timestamp: new Date().toISOString(),
      ...body,
    };

    let leads = [];

    if (fs.existsSync(dataFilePath)) {
      const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
      try {
        leads = JSON.parse(fileContent);
        if (!Array.isArray(leads)) {
          leads = [];
        }
      } catch (error) {
        console.error("Error parsing JSON file, resetting:", error);
        leads = [];
      }
    }

    leads.push(newEntry);

    fs.writeFileSync(dataFilePath, JSON.stringify(leads, null, 2));

    return NextResponse.json({ success: true, message: 'Lead saved successfully', data: newEntry }, { status: 201 });

  } catch (error) {
    console.error("Error processing postback:", error);
    return NextResponse.json({ success: false, message: 'Invalid request body' }, { status: 400 });
  }
}

export async function GET() {
    // Simple GET endpoint to retrieve data via API if needed, 
    // though we'll use Server Components for the dashboard.
    if (fs.existsSync(dataFilePath)) {
        const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
        try {
            const leads = JSON.parse(fileContent);
            return NextResponse.json(leads);
        } catch (e) {
             return NextResponse.json([]);
        }
    }
    return NextResponse.json([]);
}

