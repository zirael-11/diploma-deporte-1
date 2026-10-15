export const quizRoles = ['playmaker', 'dribbler', 'striker', 'goalkeeper'];
export const quizQuestions = [
  { key: 'locker.q1', roles: ['playmaker', 'dribbler', 'striker', 'goalkeeper'] },
  { key: 'locker.q2', roles: ['goalkeeper', 'striker', 'playmaker', 'dribbler'] },
  { key: 'locker.q3', roles: ['dribbler', 'playmaker', 'goalkeeper', 'striker'] },
  { key: 'locker.q4', roles: ['striker', 'goalkeeper', 'dribbler', 'playmaker'] },
  { key: 'locker.q5', roles: ['playmaker', 'goalkeeper', 'striker', 'dribbler'] },
  { key: 'locker.q6', roles: ['dribbler', 'striker', 'playmaker', 'goalkeeper'] },
  { key: 'locker.q7', roles: ['goalkeeper', 'playmaker', 'dribbler', 'striker'] },
];

export function getQuizResult(answers) {
  if (answers.length !== quizQuestions.length || answers.some(role => !quizRoles.includes(role))) {
    throw new Error('Complete all questions before calculating the result');
  }
  const scores = Object.fromEntries(quizRoles.map(role => [role, 0]));
  answers.forEach(role => { scores[role] += 1; });
  const best = Math.max(...Object.values(scores));
  // In a tie, the latest answer decides; no role gets a hidden advantage.
  return [...answers].reverse().find(role => scores[role] === best);
}
