import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import fs from 'fs';
import path from 'path';

async function getLeads() {
  const dataFilePath = path.join(process.cwd(), 'leads.json');
  if (fs.existsSync(dataFilePath)) {
    const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
    try {
      return JSON.parse(fileContent);
    } catch (error) {
      return [];
    }
  }
  return [];
}

export default async function Dashboard() {
  const leads = await getLeads();

  // Collect all unique keys for table headers
  const allKeys = new Set<string>();
  leads.forEach((lead: any) => {
    Object.keys(lead).forEach(key => allKeys.add(key));
  });
  
  // Ensure 'id' and 'timestamp' are first if they exist
  const sortedKeys = Array.from(allKeys).sort((a, b) => {
    if (a === 'id') return -1;
    if (b === 'id') return 1;
    if (a === 'timestamp') return -1;
    if (b === 'timestamp') return 1;
    return a.localeCompare(b);
  });

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Leads Dashboard</CardTitle>
        </CardHeader>
        <CardContent>
          {leads.length === 0 ? (
            <div className="text-center text-muted-foreground py-10">
              No leads found. Send a POST request to <code className="bg-muted px-1 py-0.5 rounded">/api/postback</code> to see data here.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    {sortedKeys.map((key) => (
                      <TableHead key={key} className="capitalize">
                        {key}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leads.map((lead: any, index: number) => (
                    <TableRow key={lead.id || index}>
                      {sortedKeys.map((key) => (
                        <TableCell key={`${lead.id || index}-${key}`}>
                          {typeof lead[key] === 'object' ? JSON.stringify(lead[key]) : String(lead[key] || '')}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
