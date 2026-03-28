import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ─── Factory ───────────────────────────────────────────
  const factory = await prisma.factory.create({
    data: {
      name: 'Apex Manufacturing',
      factoryCode: 'APEX-001',
      address: '1200 Industrial Blvd, Detroit, MI 48201',
    },
  });

  console.log('  ✓ Factory created');

  // ─── Departments ───────────────────────────────────────
  const departments = await Promise.all([
    prisma.department.create({ data: { name: 'Production', color: '#3B82F6', factoryId: factory.id } }),
    prisma.department.create({ data: { name: 'Warehouse', color: '#8B5CF6', factoryId: factory.id } }),
    prisma.department.create({ data: { name: 'Packaging', color: '#F59E0B', factoryId: factory.id } }),
    prisma.department.create({ data: { name: 'Maintenance', color: '#10B981', factoryId: factory.id } }),
    prisma.department.create({ data: { name: 'Quality', color: '#EF4444', factoryId: factory.id } }),
  ]);

  console.log('  ✓ Departments created');

  // ─── Employees ─────────────────────────────────────────
  const employees = await Promise.all([
    prisma.employee.create({
      data: {
        fullName: 'Admin User', phone: '+15551000001', jobTitle: 'Plant Manager',
        employeeCode: 'EMP001', role: 'FACTORY_ADMIN', factoryId: factory.id, departmentId: departments[0].id,
      },
    }),
    prisma.employee.create({
      data: {
        fullName: 'David Margolis', phone: '+15551000002', jobTitle: 'Production Lead',
        employeeCode: 'EMP002', role: 'MANAGER', factoryId: factory.id, departmentId: departments[0].id,
      },
    }),
    prisma.employee.create({
      data: {
        fullName: 'Sarah Klein', phone: '+15551000003', jobTitle: 'Warehouse Supervisor',
        employeeCode: 'EMP003', role: 'MANAGER', factoryId: factory.id, departmentId: departments[1].id,
      },
    }),
    prisma.employee.create({
      data: {
        fullName: 'Mike Rodriguez', phone: '+15551000004', jobTitle: 'Packaging Operator',
        employeeCode: 'EMP004', role: 'EMPLOYEE', factoryId: factory.id, departmentId: departments[2].id,
      },
    }),
    prisma.employee.create({
      data: {
        fullName: 'Lisa Torres', phone: '+15551000005', jobTitle: 'Maintenance Tech',
        employeeCode: 'EMP005', role: 'EMPLOYEE', factoryId: factory.id, departmentId: departments[3].id,
      },
    }),
    prisma.employee.create({
      data: {
        fullName: 'John Park', phone: '+15551000006', jobTitle: 'QA Inspector',
        employeeCode: 'EMP006', role: 'EMPLOYEE', factoryId: factory.id, departmentId: departments[4].id,
      },
    }),
  ]);

  console.log('  ✓ Employees created');

  // ─── Subscription ──────────────────────────────────────
  await prisma.subscription.create({
    data: {
      factoryId: factory.id,
      tier: 'PREMIUM',
      status: 'ACTIVE',
      monthlyPrice: 700,
      startDate: new Date(),
      endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    },
  });

  console.log('  ✓ Subscription created');

  // ─── Campaign ──────────────────────────────────────────
  const campaign = await prisma.campaign.create({
    data: {
      title: 'Reduce Energy Consumption',
      description: 'Find innovative ways to reduce factory energy usage by 15% this quarter.',
      status: 'ACTIVE',
      startDate: new Date(),
      endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      targetIdeas: 30,
      tags: ['Energy', 'Sustainability'],
      factoryId: factory.id,
      createdById: employees[0].id,
    },
  });

  console.log('  ✓ Campaign created');

  // ─── Ideas ─────────────────────────────────────────────
  const ideaData = [
    { title: 'Automated conveyor belt alignment sensor', desc: 'Install laser sensors on conveyor belts to auto-correct misalignment, reducing downtime by 2 hours per shift.', dept: 0, emp: 1, status: 'APPROVED', savings: 15600 },
    { title: 'LED lighting upgrade in warehouse zone B', desc: 'Replace fluorescent fixtures with LED panels. Expected 40% energy reduction in zone B.', dept: 1, emp: 2, status: 'UNDER_REVIEW', savings: 8400 },
    { title: 'Reusable packaging insert design', desc: 'Design stackable, reusable foam inserts for fragile shipments to reduce material waste.', dept: 2, emp: 3, status: 'SUBMITTED', savings: 12200 },
    { title: 'Predictive maintenance schedule for CNC #4', desc: 'Implement vibration sensors and data analytics to predict CNC machine failures before they occur.', dept: 3, emp: 4, status: 'IN_IMPLEMENTATION', savings: 22000 },
    { title: 'Batch quality sampling optimization', desc: 'Statistical model to reduce sample size while maintaining defect detection rate.', dept: 4, emp: 5, status: 'COMPLETED', savings: 9800 },
    { title: 'Solar panel installation for roof section C', desc: 'Install 120 solar panels on the unused roof area. Payback period estimated at 3.5 years.', dept: 0, emp: 1, status: 'APPROVED', savings: 18500 },
    { title: 'Automated inventory barcode scanning', desc: 'Deploy handheld scanners with real-time inventory sync to reduce counting errors.', dept: 1, emp: 2, status: 'COMPLETED', savings: 6700 },
    { title: 'Heat recovery from exhaust system', desc: 'Capture waste heat from production exhaust to pre-heat process water.', dept: 3, emp: 4, status: 'SUBMITTED', savings: 11000 },
  ];

  for (const idea of ideaData) {
    await prisma.idea.create({
      data: {
        title: idea.title,
        description: idea.desc,
        status: idea.status as 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'IN_IMPLEMENTATION' | 'COMPLETED',
        departmentId: departments[idea.dept].id,
        submittedById: employees[idea.emp].id,
        factoryId: factory.id,
        estimatedSavings: idea.savings,
        campaignId: idea.title.toLowerCase().includes('energy') || idea.title.toLowerCase().includes('solar') || idea.title.toLowerCase().includes('heat')
          ? campaign.id : null,
      },
    });
  }

  console.log('  ✓ Ideas created');

  // ─── Innovation Map Areas ──────────────────────────────
  const areas = [
    { name: 'Production Floor', x: 50, y: 100, w: 400, h: 250, ideas: 42, savings: 52000, heat: 85 },
    { name: 'Warehouse', x: 500, y: 100, w: 250, h: 200, ideas: 28, savings: 34000, heat: 65 },
    { name: 'Packaging Zone', x: 50, y: 400, w: 300, h: 150, ideas: 18, savings: 21000, heat: 45 },
    { name: 'Maintenance Bay', x: 400, y: 400, w: 200, h: 150, ideas: 15, savings: 19000, heat: 55 },
    { name: 'Quality Lab', x: 650, y: 350, w: 150, h: 200, ideas: 12, savings: 14000, heat: 35 },
  ];

  for (const area of areas) {
    await prisma.innovationMapArea.create({
      data: {
        name: area.name,
        factoryId: factory.id,
        coordX: area.x,
        coordY: area.y,
        coordWidth: area.w,
        coordHeight: area.h,
        ideaCount: area.ideas,
        totalSavings: area.savings,
        heatLevel: area.heat,
      },
    });
  }

  console.log('  ✓ Innovation map areas created');

  // ─── Help Articles ─────────────────────────────────────
  const articles = [
    { title: 'Getting Started', content: 'Welcome to Factory Innovation Hub! Start by browsing the dashboard to see current innovation activity.', category: 'getting-started', order: 1 },
    { title: 'Submitting Your First Idea', content: 'Navigate to Ideas → New Idea. Fill in a clear title, detailed description, and select your department.', category: 'getting-started', order: 2 },
    { title: 'Understanding Idea Statuses', content: 'Ideas move through: Submitted → Under Review → Approved → In Implementation → Completed. Rejected ideas can be revised.', category: 'ideas', order: 1 },
    { title: 'Using the ROI Calculator', content: 'Input time, material, and energy savings to see estimated yearly financial impact of your ideas.', category: 'roi', order: 1 },
  ];

  for (const article of articles) {
    await prisma.helpArticle.create({
      data: { ...article, factoryId: factory.id },
    });
  }

  console.log('  ✓ Help articles created');

  console.log('\n✅ Seed complete!');
  console.log(`\n📱 Login with phone: +15551000001 (Admin)`);
  console.log(`   Or: +15551000002 (Manager)`);
  console.log(`   Or: +15551000004 (Employee)`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
