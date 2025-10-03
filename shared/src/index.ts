export type User = { id: string; email: string; name: string; points: number };
export type Publication = { id: string; title: string; abstract: string; content: string };
export type Experiment = { id: string; name: string; parameters: Record<string, unknown>; result?: unknown };
export type Message = { id: string; text: string; userId: string };
export type Achievement = { id: string; label: string; userId?: string };

export function formatPoints(points: number){
  return `${points} pts`;
}



