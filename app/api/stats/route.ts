import { prisma } from '@/lib/prisma';
import { successResponse, errorResponse } from '@/lib/api-response';

export async function GET() {
  try {
    const totalProjects = await prisma.project.count();
    const activeProjects = await prisma.project.count({ where: { status: 'ACTIVE' } });
    const totalTasks = await prisma.task.count();
    const completedTasks = await prisma.task.count({ where: { status: 'done' } });
    const overdueTasks = await prisma.task.count({
      where: { dueDate: { lt: new Date() }, status: { not: 'done' } },
    });
    const teamMembers = await prisma.user.count();

    const tasks = await prisma.task.findMany({ select: { status: true } });
    const tasksByStatus = tasks.reduce((acc, t) => {
      acc[t.status] = (acc[t.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const activities = await prisma.activity.findMany({ take: 5, orderBy: { createdAt: 'desc' } });

    return successResponse({
      stats: { activeProjects, totalProjects, completedTasks, totalTasks, overdueTasks, teamMembers },
      tasksByStatus,
      activities,
    });
  } catch (err) {
    return errorResponse('Failed to fetch stats', 500);
  }
}
