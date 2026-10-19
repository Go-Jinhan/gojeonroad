import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CLASSIC_BOOKS } from '@/constants/classicsData';

export default function BookDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const book = CLASSIC_BOOKS.find((b) => b.id === id) || CLASSIC_BOOKS[0];

  return (
    <SafeAreaView className="flex-1 bg-[#FAF8F5]" edges={['top']}>
      {/* 상단 네비게이션 바 */}
      <View className="flex-row items-center justify-between px-5 py-3 border-b border-stone-200/50">
        <Pressable
          onPress={() => router.back()}
          className="py-1 px-2 -ml-2 rounded-xl active:bg-stone-200/50">
          <Text className="text-base text-amber-900 font-semibold">‹ 뒤로</Text>
        </Pressable>
        <Text className="text-sm font-bold text-stone-800" numberOfLines={1}>
          {book.title}
        </Text>
        <View className="w-8" />
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}>
        {/* 책 헤더 정보 */}
        <View className="items-center mb-6">
          <View className="bg-amber-100 px-3 py-1 rounded-full mb-3">
            <Text className="text-xs font-bold text-amber-900">
              {book.region === 'east' ? '동양 고전' : '서양 고전'} · {book.era}
            </Text>
          </View>
          <Text className="text-3xl font-black text-stone-900 text-center">
            {book.title}
          </Text>
          {book.originalTitle && (
            <Text className="text-xs text-stone-600 mt-1 font-serif">
              {book.originalTitle}
            </Text>
          )}
          <Text className="text-sm font-medium text-stone-600 mt-2">
            {book.author} · 약 {book.pageCount}쪽
          </Text>
        </View>

        {/* 한 줄 요약 & 명언 */}
        <View className="bg-white rounded-3xl p-5 border border-stone-200 shadow-sm mb-6">
          <Text className="text-sm font-serif italic text-amber-950 leading-relaxed text-center mb-3">
            "{book.tagline}"
          </Text>
          <View className="h-px bg-stone-100 my-2" />
          <Text className="text-xs text-stone-500 font-serif leading-relaxed text-center">
            대표 구절: "{book.representativeQuote}"
          </Text>
        </View>

        {/* 왜 지금 이 책을 읽어야 하는가? */}
        <View className="mb-6">
          <Text className="text-base font-bold text-stone-900 mb-2.5">
            💡 왜 지금 이 책을 읽어야 하는가?
          </Text>
          <View className="bg-amber-50/60 rounded-3xl p-5 border border-amber-200/60">
            <Text className="text-sm text-stone-800 leading-relaxed font-sans">
              {book.whyRead}
            </Text>
          </View>
        </View>

        {/* 줄거리 및 배경 */}
        <View className="mb-6">
          <Text className="text-base font-bold text-stone-900 mb-2.5">
            📖 작품 개요
          </Text>
          <View className="bg-white rounded-3xl p-5 border border-stone-200 shadow-sm">
            <Text className="text-sm text-stone-700 leading-relaxed">
              {book.summary}
            </Text>
          </View>
        </View>

        {/* 사유를 이끄는 핵심 질문들 */}
        <View className="mb-6">
          <Text className="text-base font-bold text-stone-900 mb-2.5">
            ❓ 읽으며 던져야 할 사유의 질문
          </Text>
          <View className="bg-white rounded-3xl p-5 border border-stone-200 shadow-sm gap-y-3">
            {book.keyQuestions.map((q, idx) => (
              <View key={idx} className="flex-row items-start">
                <Text className="text-amber-800 font-bold mr-2 text-sm">
                  {idx + 1}.
                </Text>
                <Text className="text-sm text-stone-700 flex-1 leading-relaxed">
                  {q}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* 하단 고정 액션 버튼 */}
      <View className="absolute bottom-0 left-0 right-0 p-5 bg-[#FAF8F5]/95 border-t border-stone-200/60">
        <Pressable
          onPress={() => router.push('/timer')}
          className="bg-amber-900 active:bg-amber-950 py-4 rounded-2xl items-center shadow-md">
          <Text className="text-white font-bold text-base">
            📖 이 책으로 집중 독서 시작하기
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
