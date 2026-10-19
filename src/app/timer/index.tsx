import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, AppState, AppStateStatus } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function TimerScreen() {
  const router = useRouter();
  const [secondsLeft, setSecondsLeft] = useState(30 * 60); // 30분 기본
  const [isRunning, setIsRunning] = useState(true);
  const [appStateStatus, setAppStateStatus] = useState<AppStateStatus>(AppState.currentState);
  const [interruptionCount, setInterruptionCount] = useState(0);

  // 타이머 카운트다운
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRunning && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, secondsLeft]);

  // 앱 이탈 감지 (Strict Focus Mode)
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (
        appStateStatus === 'active' &&
        nextAppState.match(/inactive|background/)
      ) {
        // 앱을 벗어남!
        setInterruptionCount((prev) => prev + 1);
      }
      setAppStateStatus(nextAppState);
    });

    return () => {
      subscription.remove();
    };
  }, [appStateStatus]);

  const minutes = Math.floor(secondsLeft / 60);
  const remainingSecs = secondsLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(remainingSecs).padStart(2, '0')}`;

  return (
    <SafeAreaView className="flex-1 bg-stone-950 justify-between p-6">
      {/* 상단 닫기/포기 버튼 */}
      <View className="flex-row justify-between items-center pt-2">
        <Pressable
          onPress={() => router.back()}
          className="bg-stone-900 px-4 py-2 rounded-xl">
          <Text className="text-stone-400 text-xs font-semibold">✕ 독서 종료</Text>
        </Pressable>
        <View className="bg-amber-950/80 px-3 py-1 rounded-full border border-amber-800/40">
          <Text className="text-amber-400 text-xs font-medium">경계 몰입 모드</Text>
        </View>
      </View>

      {/* 중앙 카운트다운 게이지 */}
      <View className="items-center py-10">
        <Text className="text-stone-500 text-xs font-mono tracking-widest uppercase mb-4">
          고전 사유에 집중하는 시간
        </Text>

        <View className="w-64 h-64 rounded-full border-4 border-amber-900/60 items-center justify-center bg-stone-900/60 shadow-2xl">
          <Text className="text-6xl font-black text-amber-100 font-mono tracking-tighter">
            {formattedTime}
          </Text>
          <Text className="text-xs text-amber-500/80 mt-2 font-medium">
            {isRunning ? '몰입 진행 중' : '일시 정지'}
          </Text>
        </View>

        {/* 이탈 감지 경고 표시 */}
        {interruptionCount > 0 && (
          <View className="mt-8 bg-red-950/60 border border-red-800/50 px-4 py-2 rounded-2xl">
            <Text className="text-red-300 text-xs font-medium">
              ⚠️ 주의: 독서 중 앱 이탈이 {interruptionCount}회 감지되었습니다!
            </Text>
          </View>
        )}
      </View>

      {/* 하단 컨트롤러 */}
      <View className="pb-4 gap-y-3">
        <Pressable
          onPress={() => setIsRunning(!isRunning)}
          className={`py-4 rounded-2xl items-center ${
            isRunning ? 'bg-stone-800 active:bg-stone-700' : 'bg-amber-600 active:bg-amber-700'
          }`}>
          <Text className="text-white font-bold text-base">
            {isRunning ? '잠시 멈춤' : '다시 몰입하기'}
          </Text>
        </Pressable>

        <Text className="text-[11px] text-stone-500 text-center">
          스마트폰 화면을 끄거나 다른 앱으로 이동하면 이탈로 기록됩니다.
        </Text>
      </View>
    </SafeAreaView>
  );
}
