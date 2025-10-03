import crypto from 'crypto';

export class InMemoryRepo {
  users: any[] = [];
  publications: any[] = [
    { id: 'p1', title: 'Microgravity and Cell Differentiation', abstract: 'Study abstract', content: 'Full text...' },
    { id: 'p2', title: 'Radiation Effects on DNA Repair', abstract: 'Study abstract', content: 'Full text...' }
  ];
  experiments: any[] = [];

  async createUser(email: string, passwordHash: string, name: string){
    const user = { id: crypto.randomUUID(), email, passwordHash, name, points: 0 };
    this.users.push(user);
    return user;
  }
  async findUserByEmail(email: string){
    return this.users.find(u => u.email === email) || null;
  }
  async listPublications(){ return this.publications; }
  async listExperiments(){ return this.experiments; }
}



