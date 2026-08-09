import { PrismaClient, ActivityCategory, Gender, RegistrationSource, StoragePersistenceMode } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // 1. Clean up existing data in reverse order of dependencies
  await prisma.attendance.deleteMany();
  await prisma.enrollment.deleteMany();
  await prisma.activity.deleteMany();
  await prisma.beneficiary.deleteMany();

  console.log('🧹 Cleaned existing database tables.');

  // 2. Seed Activities (Cursos y Eventos CAM Huacho)
  const activitiesData = [
    // Cursos
    {
      id: 'course-taichi',
      name: 'Taller de Taichi y Gimnasia Suave',
      category: ActivityCategory.COURSE,
      description: 'Ejercicio de bajo impacto para equilibrio, respiración y movilidad articular.',
      iconName: 'heart-pulse',
      scheduleOrLocation: 'Lunes y Miércoles 08:30 AM - Patio Central CAM',
      isCustom: false,
    },
    {
      id: 'course-computacion',
      name: 'Computación e Inclusión Digital',
      category: ActivityCategory.COURSE,
      description: 'Uso de smartphone, internet, trámites digitales y redes sociales seguras.',
      iconName: 'monitor',
      scheduleOrLocation: 'Martes y Jueves 10:00 AM - Aula de Cómputo',
      isCustom: false,
    },
    {
      id: 'course-manualidades',
      name: 'Manualidades y Artesanías',
      category: ActivityCategory.COURSE,
      description: 'Trabajos en bordado, pintura en tela y confección decorativa.',
      iconName: 'palette',
      scheduleOrLocation: 'Miércoles y Viernes 03:00 PM - Taller de Manualidades',
      isCustom: false,
    },
    {
      id: 'course-memoria',
      name: 'Taller de Memoria y Estimulación Cognitiva',
      category: ActivityCategory.COURSE,
      description: 'Ejercicios cerebrales, juegos mentales y dinamización de memoria activa.',
      iconName: 'brain',
      scheduleOrLocation: 'Lunes y Jueves 11:00 AM - Aula 2',
      isCustom: false,
    },
    {
      id: 'course-danza',
      name: 'Danzas Folklóricas y Marineras',
      category: ActivityCategory.COURSE,
      description: 'Ritmo, expresión corporal y folklore peruano adaptado para adultos mayores.',
      iconName: 'music',
      scheduleOrLocation: 'Viernes 09:00 AM - Salón de Eventos',
      isCustom: false,
    },
    {
      id: 'course-reposteria',
      name: 'Cocina Saludable y Repostería',
      category: ActivityCategory.COURSE,
      description: 'Preparación de recetas nutritivas y postres bajos en azúcar.',
      iconName: 'utensils',
      scheduleOrLocation: 'Martes 03:30 PM - Cocina Taller',
      isCustom: false,
    },
    // Eventos
    {
      id: 'event-aniversario',
      name: 'Ceremonia de Aniversario CAM Huacho - EsSalud',
      category: ActivityCategory.EVENT,
      description: 'Celebración institucional con presentaciones artísticas y reconocimientos.',
      iconName: 'award',
      scheduleOrLocation: 'Auditorio Principal EsSalud Huacho',
      isCustom: false,
    },
    {
      id: 'event-paseo',
      name: 'Paseo Recreativo a la Campiña de Huacho',
      category: ActivityCategory.EVENT,
      description: 'Jornada de integración, aire libre, dinámicas de grupo y almuerzo de confraternidad.',
      iconName: 'sun',
      scheduleOrLocation: 'Campiña de Huacho - Salida 08:00 AM',
      isCustom: false,
    },
    {
      id: 'event-feria',
      name: 'Feria Informativa de Salud Preventiva y Nutrición',
      category: ActivityCategory.EVENT,
      description: 'Tamizajes de presión, glucosa y charlas educativas para asegurados.',
      iconName: 'activity',
      scheduleOrLocation: 'Plaza de Armas de Huacho',
      isCustom: false,
    },
    {
      id: 'event-encuentro',
      name: 'Encuentro Intergeneracional CAM & Juventud',
      category: ActivityCategory.EVENT,
      description: 'Intercambio de experiencias y saberes tradicionales entre adultos mayores y estudiantes.',
      iconName: 'users',
      scheduleOrLocation: 'Salón de Usos Múltiples CAM Huacho',
      isCustom: false,
    },
  ];

  for (const act of activitiesData) {
    await prisma.activity.create({ data: act });
  }
  console.log(`✅ Created ${activitiesData.length} activities (courses and events).`);

  // 3. Seed Beneficiaries (Usuarios / Padrón CAM Huacho)
  const beneficiariesData = [
    {
      dni: '15420188',
      firstNames: 'Maria Elena',
      lastNames: 'Rosas Morales',
      fullName: 'MARIA ELENA ROSAS MORALES',
      age: 68,
      gender: Gender.F,
      phone: '987654321',
      registrationSource: RegistrationSource.DATABASE,
    },
    {
      dni: '08123456',
      firstNames: 'Carlos Alberto',
      lastNames: 'Mendoza Ugarte',
      fullName: 'CARLOS ALBERTO MENDOZA UGARTE',
      age: 72,
      gender: Gender.M,
      phone: '912345678',
      registrationSource: RegistrationSource.DATABASE,
    },
    {
      dni: '10987654',
      firstNames: 'Rosa Herminia',
      lastNames: 'Salazar Castro',
      fullName: 'ROSA HERMINIA SALAZAR CASTRO',
      age: 65,
      gender: Gender.F,
      phone: '934567890',
      registrationSource: RegistrationSource.DATABASE,
    },
    {
      dni: '15678901',
      firstNames: 'Jorge Luis',
      lastNames: 'Chávez Palacios',
      fullName: 'JORGE LUIS CHÁVEZ PALACIOS',
      age: 75,
      gender: Gender.M,
      phone: '945678901',
      registrationSource: RegistrationSource.DATABASE,
    },
    {
      dni: '25896314',
      firstNames: 'Ana Isabel',
      lastNames: 'García Fernández',
      fullName: 'ANA ISABEL GARCÍA FERNÁNDEZ',
      age: 70,
      gender: Gender.F,
      phone: '956789012',
      registrationSource: RegistrationSource.DATABASE,
    },
    {
      dni: '36925814',
      firstNames: 'Pedro Manuel',
      lastNames: 'Reyes Ramírez',
      fullName: 'PEDRO MANUEL REYES RAMÍREZ',
      age: 80,
      gender: Gender.M,
      phone: '967890123',
      registrationSource: RegistrationSource.DATABASE,
    },
    {
      dni: '47852369',
      firstNames: 'Carmen Rosa',
      lastNames: 'Torres Vidal',
      fullName: 'CARMEN ROSA TORRES VIDAL',
      age: 67,
      gender: Gender.F,
      phone: '978901234',
      registrationSource: RegistrationSource.DATABASE,
    },
    {
      dni: '58963214',
      firstNames: 'Hugo Enrique',
      lastNames: 'Navarro Silva',
      fullName: 'HUGO ENRIQUE NAVARRO SILVA',
      age: 74,
      gender: Gender.M,
      phone: '989012345',
      registrationSource: RegistrationSource.DATABASE,
    },
    {
      dni: '69852147',
      firstNames: 'Luz Marina',
      lastNames: 'Córdova Paredes',
      fullName: 'LUZ MARINA CÓRDOVA PAREDES',
      age: 69,
      gender: Gender.F,
      phone: undefined,
      registrationSource: RegistrationSource.LOCAL,
    },
    {
      dni: '74125896',
      firstNames: 'Victor Raul',
      lastNames: 'Haya Benítez',
      fullName: 'VICTOR RAUL HAYA BENÍTEZ',
      age: 77,
      gender: Gender.M,
      phone: '901234567',
      registrationSource: RegistrationSource.DATABASE,
    },
    {
      dni: '85236914',
      firstNames: 'Gladys Beatriz',
      lastNames: 'Espinoza Alva',
      fullName: 'GLADYS BEATRIZ ESPINOZA ALVA',
      age: 71,
      gender: Gender.F,
      phone: '911223344',
      registrationSource: RegistrationSource.DATABASE,
    },
    {
      dni: '96325874',
      firstNames: 'Segundo Felipe',
      lastNames: 'Vásquez Medina',
      fullName: 'SEGUNDO FELIPE VÁSQUEZ MEDINA',
      age: 82,
      gender: Gender.M,
      phone: undefined,
      registrationSource: RegistrationSource.DATABASE,
    },
  ];

  for (const ben of beneficiariesData) {
    await prisma.beneficiary.create({ data: ben });
  }
  console.log(`✅ Created ${beneficiariesData.length} beneficiaries.`);

  // 4. Seed Enrollments (Asignaciones de Usuarios a Cursos / Eventos)
  const enrollmentsData = [
    // Taichi
    { activityId: 'course-taichi', beneficiaryDni: '15420188' },
    { activityId: 'course-taichi', beneficiaryDni: '08123456' },
    { activityId: 'course-taichi', beneficiaryDni: '10987654' },
    { activityId: 'course-taichi', beneficiaryDni: '15678901' },
    { activityId: 'course-taichi', beneficiaryDni: '25896314' },
    // Computación
    { activityId: 'course-computacion', beneficiaryDni: '08123456' },
    { activityId: 'course-computacion', beneficiaryDni: '36925814' },
    { activityId: 'course-computacion', beneficiaryDni: '58963214' },
    // Manualidades
    { activityId: 'course-manualidades', beneficiaryDni: '15420188' },
    { activityId: 'course-manualidades', beneficiaryDni: '47852369' },
    { activityId: 'course-manualidades', beneficiaryDni: '69852147' },
    { activityId: 'course-manualidades', beneficiaryDni: '85236914' },
    // Evento Aniversario
    { activityId: 'event-aniversario', beneficiaryDni: '15420188' },
    { activityId: 'event-aniversario', beneficiaryDni: '08123456' },
    { activityId: 'event-aniversario', beneficiaryDni: '10987654' },
    { activityId: 'event-aniversario', beneficiaryDni: '15678901' },
    { activityId: 'event-aniversario', beneficiaryDni: '74125896' },
    { activityId: 'event-aniversario', beneficiaryDni: '96325874' },
  ];

  for (const enr of enrollmentsData) {
    await prisma.enrollment.create({
      data: {
        activityId: enr.activityId,
        beneficiaryDni: enr.beneficiaryDni,
        status: 'ACTIVE',
      },
    });
  }
  console.log(`✅ Created ${enrollmentsData.length} enrollments.`);

  // 5. Seed Attendance Records (Asistencias Diarias con Fechas Distintas)
  const now = new Date();
  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const twoWeeksAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);

  const attendancesData = [
    // Taichi - Hace 2 Semanas (Lunes)
    {
      id: 'att-taichi-2w-1',
      beneficiaryDni: '15420188',
      activityId: 'course-taichi',
      activityCategory: ActivityCategory.COURSE,
      activityName: 'Taller de Taichi y Gimnasia Suave',
      registeredAt: twoWeeksAgo,
      storageMode: StoragePersistenceMode.DATABASE,
      notes: 'Asistencia normal',
    },
    {
      id: 'att-taichi-2w-2',
      beneficiaryDni: '08123456',
      activityId: 'course-taichi',
      activityCategory: ActivityCategory.COURSE,
      activityName: 'Taller de Taichi y Gimnasia Suave',
      registeredAt: twoWeeksAgo,
      storageMode: StoragePersistenceMode.DATABASE,
    },
    // Taichi - Hace 1 Semana (Lunes pasado)
    {
      id: 'att-taichi-1w-1',
      beneficiaryDni: '15420188',
      activityId: 'course-taichi',
      activityCategory: ActivityCategory.COURSE,
      activityName: 'Taller de Taichi y Gimnasia Suave',
      registeredAt: oneWeekAgo,
      storageMode: StoragePersistenceMode.DATABASE,
    },
    {
      id: 'att-taichi-1w-2',
      beneficiaryDni: '10987654',
      activityId: 'course-taichi',
      activityCategory: ActivityCategory.COURSE,
      activityName: 'Taller de Taichi y Gimnasia Suave',
      registeredAt: oneWeekAgo,
      storageMode: StoragePersistenceMode.DATABASE,
    },
    {
      id: 'att-taichi-1w-3',
      beneficiaryDni: '15678901',
      activityId: 'course-taichi',
      activityCategory: ActivityCategory.COURSE,
      activityName: 'Taller de Taichi y Gimnasia Suave',
      registeredAt: oneWeekAgo,
      storageMode: StoragePersistenceMode.DATABASE,
    },
    // Taichi - Hoy (Toma de Asistencia de Hoy)
    {
      id: 'att-taichi-today-1',
      beneficiaryDni: '15420188',
      activityId: 'course-taichi',
      activityCategory: ActivityCategory.COURSE,
      activityName: 'Taller de Taichi y Gimnasia Suave',
      registeredAt: now,
      storageMode: StoragePersistenceMode.DATABASE,
      notes: 'Llegó temprano',
    },
    {
      id: 'att-taichi-today-2',
      beneficiaryDni: '08123456',
      activityId: 'course-taichi',
      activityCategory: ActivityCategory.COURSE,
      activityName: 'Taller de Taichi y Gimnasia Suave',
      registeredAt: now,
      storageMode: StoragePersistenceMode.DATABASE,
    },
    {
      id: 'att-taichi-today-3',
      beneficiaryDni: '25896314',
      activityId: 'course-taichi',
      activityCategory: ActivityCategory.COURSE,
      activityName: 'Taller de Taichi y Gimnasia Suave',
      registeredAt: now,
      storageMode: StoragePersistenceMode.DATABASE,
    },
    // Computación - Hoy
    {
      id: 'att-comp-today-1',
      beneficiaryDni: '08123456',
      activityId: 'course-computacion',
      activityCategory: ActivityCategory.COURSE,
      activityName: 'Computación e Inclusión Digital',
      registeredAt: now,
      storageMode: StoragePersistenceMode.DATABASE,
    },
    {
      id: 'att-comp-today-2',
      beneficiaryDni: '36925814',
      activityId: 'course-computacion',
      activityCategory: ActivityCategory.COURSE,
      activityName: 'Computación e Inclusión Digital',
      registeredAt: now,
      storageMode: StoragePersistenceMode.DATABASE,
    },
  ];

  for (const att of attendancesData) {
    await prisma.attendance.create({ data: att });
  }
  console.log(`✅ Created ${attendancesData.length} attendance records across multiple dates.`);

  console.log('🚀 Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
