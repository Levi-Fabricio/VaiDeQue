import AsyncStorage from '@react-native-async-storage/async-storage';
import { isQuizComplete, type QuizAnswers } from '../data/quiz';
import { isVehicleId, type VehicleId } from '../data/vehicles';

const onboardingKey = 'vaideque:onboarding';
const resultKey = 'vaideque:result';
const answersKey = 'vaideque:answers';

/** Define a rota inicial conforme o estado salvo no aparelho. */
export async function startRoute() {
  const result = await AsyncStorage.getItem(resultKey);
  if (isVehicleId(result)) return '/home';
  return (await AsyncStorage.getItem(onboardingKey)) === 'done' ? '/quiz' : '/onboarding';
}

/** Marca o onboarding como concluído. */
export function finishOnboarding() {
  return AsyncStorage.setItem(onboardingKey, 'done');
}

/** Salva o veículo recomendado e as respostas do quiz. */
export async function saveResult(id: VehicleId, answers?: QuizAnswers) {
  await AsyncStorage.setItem(resultKey, id);
  if (answers) {
    await AsyncStorage.setItem(answersKey, JSON.stringify(answers));
  }
}

/** Recupera o identificador do último veículo recomendado. */
export async function lastResult() {
  const value = await AsyncStorage.getItem(resultKey);
  return isVehicleId(value) ? value : null;
}

/** Recupera as últimas respostas completas do quiz, quando disponíveis. */
export async function lastAnswers(): Promise<QuizAnswers | null> {
  const raw = await AsyncStorage.getItem(answersKey);
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const candidate = parsed as Partial<QuizAnswers>;
    return isQuizComplete(candidate) ? candidate : null;
  } catch {
    return null;
  }
}
