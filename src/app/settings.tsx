import React, { useState } from 'react';
import { View, Text, ScrollView, Switch, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function SettingsScreen() {
  const router = useRouter();

  const [isAlarmEnabled, setIsAlarmEnabled] = useState(true);
  const [isPreAlarmEnabled, setIsPreAlarmEnabled] = useState(true);
  const [isPhotoAuthEnabled, setIsPhotoAuthEnabled] = useState(true);

  return (
    <SafeAreaView className="flex-1 bg-[#FAF8F5]" edges={['top']}>
      {/* 탭 헤더 */}
      <View className="px-5 pt-4 pb-2">
        <Text className="text-2xl font-black text-stone-900">
          설정
        </Text>
        <Text className="text-xs text-stone-500 mt-0.5">
          독서 알람 및 환경 설정
        </Text>
      </View>

      <ScrollView
        className="flex-1 px-5 pt-4"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}>
        
        {/* 독서 알람 및 강제성 설정 섹션 */}
        <View className="mb-6">
          <Text className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-3 px-1">
            강제성 알림 설정
          </Text>

          <View className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-sm gap-y-5">
            {/* 기본 알람 토글 */}
            <View className="flex-row items-center justify-between">
              <View className="flex-1 mr-3">
                <Text className="text-base font-bold text-stone-900">
                  매일 아침 독서 알람
                </Text>
                <Text className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                  오전 07:00에 책 읽기를 시작하도록 깨웁니다.
                </Text>
              </View>
              <Switch
                value={isAlarmEnabled}
                onValueChange={setIsAlarmEnabled}
                trackColor={{ false: '#E7E5E4', true: '#78350F' }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View className="h-px bg-stone-100" />

            {/* 사전 알림 토글 */}
            <View className="flex-row items-center justify-between">
              <View className="flex-1 mr-3">
                <Text className="text-sm font-bold text-stone-900">
                  20분 전 사전 준비 알림
                </Text>
                <Text className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                  알람 시작 전 책을 준비시키고 사유 명언을 함께 보냅니다.
                </Text>
              </View>
              <Switch
                value={isPreAlarmEnabled}
                onValueChange={setIsPreAlarmEnabled}
                trackColor={{ false: '#E7E5E4', true: '#78350F' }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View className="h-px bg-stone-100" />

            {/* 책 표지 사진 인증 해제 모드 토글 */}
            <View className="flex-row items-center justify-between">
              <View className="flex-1 mr-3">
                <Text className="text-sm font-bold text-amber-950">
                  📸 책 표지 사진 촬영 해제 (강제 모드)
                </Text>
                <Text className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                  알라미 스타일: 책 표지를 카메라로 직접 찍어야만 알람 소리가 꺼집니다.
                </Text>
              </View>
              <Switch
                value={isPhotoAuthEnabled}
                onValueChange={setIsPhotoAuthEnabled}
                trackColor={{ false: '#E7E5E4', true: '#78350F' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </View>

        {/* 독서 시간 기본값 설정 */}
        <View className="mb-6">
          <Text className="text-xs font-bold text-stone-600 uppercase tracking-wider mb-3 px-1">
            타이머 기본 시간
          </Text>
          <View className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-sm flex-row justify-between items-center">
            <View>
              <Text className="text-sm font-bold text-stone-900">1회 권장 독서 시간</Text>
              <Text className="text-xs text-stone-500 mt-0.5">매일 몰입할 기본 목표 시간</Text>
            </View>
            <View className="bg-amber-100 px-3 py-1.5 rounded-xl">
              <Text className="text-xs font-bold text-amber-900">30분</Text>
            </View>
          </View>
        </View>

        {/* 앱 정보 */}
        <View className="bg-stone-100/80 rounded-3xl p-5 border border-stone-200/60 mb-6">
          <Text className="text-xs font-bold text-stone-700 mb-1">
            고전로드 (GOJEONROAD) v1.0.0
          </Text>
          <Text className="text-xs text-stone-500 leading-relaxed">
            AI 시대, 인류 지혜의 정수인 고전 문학 완독을 돕기 위해 만들어진 독서 습관 형성 앱입니다.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
