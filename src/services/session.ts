import AsyncStorage from '@react-native-async-storage/async-storage';
import { resultIds } from '../data/vehicles';

const onboardingKey = 'vaideque:onboarding';
const resultKey = 'vaideque:result';
export async function startRoute() {
  const result = await AsyncStorage.getItem(resultKey);
  if (resultIds(result).length > 0) return '/home';
  return (await AsyncStorage.getItem(onboardingKey)) === 'done' ? '/quiz' : '/onboarding';
}
export function finishOnboarding() {
  return AsyncStorage.setItem(onboardingKey, 'done');
}
export function saveResult(id: string) {
  return AsyncStorage.setItem(resultKey, id);
}
export async function lastResult() {
  const value = await AsyncStorage.getItem(resultKey);
  return resultIds(value).join(',') || null;
}
