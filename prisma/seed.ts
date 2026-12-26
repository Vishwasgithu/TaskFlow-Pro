import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');
  await prisma.activity.deleteMany({});
  await prisma.comment.deleteMany({});
  await prisma.notification.deleteMany({});
  await prisma.calendarEvent.deleteMany({});
  await prisma.task.deleteMany({});
  await prisma.projectMember.deleteMany({});
  await prisma.project.deleteMany({});
  await prisma.user.deleteMany({});

  const passwordHash = await bcrypt.hash('TaskFlow2026!', 10);

  const usersData = [
    { name: 'Sarah Chen', email: 'sarah.chen@taskflow.dev', role: 'ADMIN', avatarInitials: 'SC' },
    { name: 'Marcus Vance', email: 'marcus.vance@taskflow.dev', role: 'MANAGER', avatarInitials: 'MV' },
    { name: 'Elena Rostova', email: 'elena.rostova@taskflow.dev', role: 'EMPLOYEE', avatarInitials: 'ER' },
    { name: 'Alex Rivera', email: 'alex.rivera@taskflow.dev', role: 'EMPLOYEE', avatarInitials: 'AR' },
    { name: 'Dev Patel', email: 'dev.patel@taskflow.dev', role: 'EMPLOYEE', avatarInitials: 'DP' },
    { name: 'Maya Lin', email: 'maya.lin@taskflow.dev', role: 'EMPLOYEE', avatarInitials: 'ML' },
    { name: 'David Kim', email: 'david.kim@taskflow.dev', role: 'EMPLOYEE', avatarInitials: 'DK' },
    { name: 'Aarav Sharma', email: 'aarav.sharma@taskflow.dev', role: 'EMPLOYEE', avatarInitials: 'AS' },
    { name: 'Priya Iyer', email: 'priya.iyer@taskflow.dev', role: 'EMPLOYEE', avatarInitials: 'PI' },
    { name: 'Jason Smyth', email: 'jason@taskflow.dev', role: 'EMPLOYEE', avatarInitials: 'JS' },
  ];

  const users = [];
  for (const u of usersData) {
    const user = await prisma.user.create({ data: { ...u, password: passwordHash } });
    users.push(user);
  }

  const projectsData = [
    { title: 'Swasthik AI Medical Engine', description: 'Voice-based triage & guidance platform.', status: 'ACTIVE', color: '#6366f1' },
    { title: 'Asha-Sahaayak Dialect Agent', description: 'Multilingual agent aiding healthcare workers.', status: 'ACTIVE', color: '#10b981' },
    { title: 'Stripe Billing Infrastructure v2', description: 'Migration to Stripe usage-based billing.', status: 'ACTIVE', color: '#3b82f6' },
    { title: 'Design System 3.0 Glassmorphic', description: 'Linear/Vercel dark theme components.', status: 'ACTIVE', color: '#8b5cf6' },
    { title: 'Cloud Native Kubernetes Core', description: 'Multi-region deployment & pod scaling.', status: 'ON_HOLD', color: '#f59e0b' },
    { title: 'Real-Time Telemetry Pipeline', description: 'ClickHouse integration for telemetry.', status: 'COMPLETED', color: '#ec4899' },
  ];

  const projects = [];
  for (const p of projectsData) {
    const project = await prisma.project.create({ data: p });
    projects.push(project);
    for (const user of users.slice(0, 5)) {
      await prisma.projectMember.create({
        data: { projectId: project.id, userId: user.id, role: user.role === 'ADMIN' ? 'LEAD' : 'DEVELOPER' },
      });
    }
  }

  const taskTitles = [
    'Refactor Whisper speech-to-text pipeline',
    'Implement triage risk score classifier',
    'Setup WebRTC audio streaming socket server',
    'Integrate local dialect TTS model',
    'Build offline sync queue for field workers',
    'Automate WhatsApp referral triggers',
    'Create usage tier meter for API webhooks',
    'Write Stripe idempotent webhook handler',
    'Framer Motion spring layout transitions',
    'Configure Grafana Loki log dashboards',
  ];

  const tasks = [];
  for (let i = 0; i < 50; i++) {
    const title = taskTitles[i % taskTitles.length];
    const project = projects[i % projects.length];
    const assignee = users[i % users.length];
    const creator = users[(i + 2) % users.length];

    const statuses = ['todo', 'in_progress', 'in_review', 'done'];
    const priorities = ['Low', 'Medium', 'High', 'Urgent'];

    const task = await prisma.task.create({
      data: {
        title: `${title} #${i + 101}`,
        description: 'Technical task implementation requirement covering component specs & tests.',
        priority: priorities[i % priorities.length],
        status: statuses[i % statuses.length],
        projectId: project.id,
        assigneeId: assignee.id,
        creatorId: creator.id,
        dueDate: new Date(Date.now() + (i % 14) * 86400000),
      },
    });
    tasks.push(task);
  }

  for (let i = 0; i < 30; i++) {
    await prisma.comment.create({
      data: {
        content: 'PR changes reviewed. Latency benchmarks passed < 12ms!',
        taskId: tasks[i % tasks.length].id,
        userId: users[(i + 1) % users.length].id,
      },
    });
  }

  for (let i = 0; i < 5; i++) {
    await prisma.activity.create({
      data: {
        userName: users[i].name,
        action: `updated sprint milestone on ${projects[i].title}`,
        userId: users[i].id,
        projectId: projects[i].id,
      },
    });
  }

  console.log('🚀 Seeding complete!');
}

main().catch((e) => console.error(e)).finally(() => prisma.$disconnect());
