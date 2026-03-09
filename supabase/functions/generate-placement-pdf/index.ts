import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface PlacedStudent {
  id: string;
  student_name: string;
  batch_year: string;
  company_name: string;
  position: string;
  package_lpa: number;
  placement_date: string;
}

function generatePDFContent(students: PlacedStudent[]): string {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const groupedByBatch = students.reduce((acc, student) => {
    if (!acc[student.batch_year]) {
      acc[student.batch_year] = [];
    }
    acc[student.batch_year].push(student);
    return acc;
  }, {} as Record<string, PlacedStudent[]>);

  const sortedBatches = Object.keys(groupedByBatch).sort().reverse();

  let html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 40px;
      color: #333;
    }
    .header {
      text-align: center;
      margin-bottom: 40px;
      border-bottom: 3px solid #2563eb;
      padding-bottom: 20px;
    }
    .header h1 {
      color: #1e40af;
      margin: 0 0 10px 0;
      font-size: 28px;
    }
    .header h2 {
      color: #3b82f6;
      margin: 0 0 5px 0;
      font-size: 20px;
    }
    .header p {
      color: #6b7280;
      margin: 5px 0;
    }
    .stats {
      display: flex;
      justify-content: space-around;
      margin: 30px 0;
      padding: 20px;
      background: #f3f4f6;
      border-radius: 8px;
    }
    .stat-box {
      text-align: center;
    }
    .stat-box .number {
      font-size: 32px;
      font-weight: bold;
      color: #2563eb;
    }
    .stat-box .label {
      color: #6b7280;
      font-size: 14px;
      margin-top: 5px;
    }
    .batch-section {
      margin: 30px 0;
    }
    .batch-header {
      background: #2563eb;
      color: white;
      padding: 12px 20px;
      font-size: 18px;
      font-weight: bold;
      border-radius: 6px 6px 0 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 30px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
    th {
      background: #3b82f6;
      color: white;
      padding: 12px;
      text-align: left;
      font-weight: 600;
    }
    td {
      padding: 12px;
      border-bottom: 1px solid #e5e7eb;
    }
    tr:nth-child(even) {
      background: #f9fafb;
    }
    tr:hover {
      background: #f3f4f6;
    }
    .footer {
      margin-top: 50px;
      text-align: center;
      color: #6b7280;
      font-size: 12px;
      border-top: 2px solid #e5e7eb;
      padding-top: 20px;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>BVRIT Hyderabad</h1>
    <h2>Department of Pharmaceutical Engineering</h2>
    <p>Placement Statistics Report</p>
    <p>Generated on: ${currentDate}</p>
  </div>

  <div class="stats">
    <div class="stat-box">
      <div class="number">${students.length}</div>
      <div class="label">Total Placements</div>
    </div>
    <div class="stat-box">
      <div class="number">${sortedBatches.length}</div>
      <div class="label">Batches</div>
    </div>
    <div class="stat-box">
      <div class="number">${new Set(students.map(s => s.company_name)).size}</div>
      <div class="label">Companies</div>
    </div>
    <div class="stat-box">
      <div class="number">${Math.max(...students.map(s => s.package_lpa)).toFixed(1)} LPA</div>
      <div class="label">Highest Package</div>
    </div>
  </div>

  ${sortedBatches.map(batch => `
    <div class="batch-section">
      <div class="batch-header">Batch ${batch}</div>
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Company</th>
            <th>Position</th>
            <th>Package (LPA)</th>
            <th>Placement Date</th>
          </tr>
        </thead>
        <tbody>
          ${groupedByBatch[batch].map(student => `
            <tr>
              <td>${student.student_name}</td>
              <td>${student.company_name}</td>
              <td>${student.position}</td>
              <td>${student.package_lpa.toFixed(1)}</td>
              <td>${new Date(student.placement_date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `).join('')}

  <div class="footer">
    <p><strong>Department of Pharmaceutical Engineering</strong></p>
    <p>BV Raju Institute of Technology, Narsapur, Medak District, Telangana - 502313</p>
    <p>Email: phe@bvrit.ac.in | Phone: +91 8455 277 222</p>
  </div>
</body>
</html>
  `;

  return html;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { data: students, error } = await supabase
      .from("placed_students")
      .select("*")
      .order("placement_date", { ascending: false });

    if (error) {
      throw error;
    }

    const htmlContent = generatePDFContent(students || []);

    return new Response(htmlContent, {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "text/html",
        "Content-Disposition": `attachment; filename="BVRIT_Placement_Statistics_${new Date().getFullYear()}.html"`,
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
