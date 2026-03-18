import { db } from '../db';
import { users } from '../schema';

async function seed() {
  console.log('🌱 Seeding database...');

  await db.insert(users).values([
    {
      name: 'Júlio',
      email: 'julio@email.com',
      password: '123456',
    },
    {
      name: 'Naruto',
      email: 'naruto@konoha.com',
      password: 'rasengan',
    },
  ]);

  console.log('✅ Seed finalizado!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Erro no seed:', err);
  process.exit(1);
});
