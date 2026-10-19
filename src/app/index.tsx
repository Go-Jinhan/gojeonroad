import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { CLASSIC_BOOKS } from '@/constants/classicsData';
import { useReadingStore } from '@/stores/useReadingStore';

export default function HomeScreen() {
  const currentReading = useReadingStore((state) => state.currentReading);
  const readingBook = currentReading
    ? CLASSIC_BOOKS.find((b) => b.id === currentReading.bookId)
    : null;

  const featuredBook = CLASSIC_BOOKS[0]; // 논어
  const todayQuote = CLASSIC_BOOKS[1].representativeQuote; // 소크라테스

  return (
    <SafeAreaView className="flex-1 bg-[#FAF8F5]" edges={['top']}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}>
        
        {/* 헤더 */}
        <View className="pt-4 pb-5">
          <Text className="text-xs font-semibold tracking-widest text-amber-800 uppercase">
            고전 완독 습관의 길
          </Text>
          <Text className="text-3xl font-extrabold text-stone-900 mt-1">
            고전로드 (GOJEONROAD)
          </Text>
          <Text className="text-sm text-stone-500 mt-1">
            인공지능 시대, 인간 고유의 사유를 깨우는 시간
          </Text>
        </View>

        {/* 📖 현재 읽고 있는 도서 뷰 */}
        {readingBook && currentReading && (
          <View className="bg-white rounded-3xl p-5 border border-amber-200/80 shadow-sm mb-6">
            <View className="flex-row items-center justify-between mb-2">
              <View className="flex-row items-center gap-2">
                <View className="bg-amber-100 px-2.5 py-0.5 rounded-full">
                  <Text className="text-[11px] font-bold text-amber-900">
                    📖 읽는 중
                  </Text>
                </View>
                <Text className="text-xs font-medium text-stone-500">
                  {currentReading.daysReading}일째 사유 중
                </Text>
              </View>
              <Text className="text-xs font-bold text-amber-800">
                {currentReading.progressPercent}%
              </Text>
            </View>

            <Text className="text-xl font-bold text-stone-900">
              {readingBook.title}
            </Text>
            <Text className="text-xs text-stone-500 font-medium mb-3">
              {readingBook.author} · {currentReading.currentPage}p / {currentReading.totalPage}p
            </Text>

            {/* 게이지 바 */}
            <View className="w-full bg-stone-100 h-2 rounded-full overflow-hidden mb-4">
              <View
                className="bg-amber-800 h-full rounded-full"
                style={{ width: `${currentReading.progressPercent}%` }}
              />
            </View>

            <View className="flex-row gap-2">
              <Link href={`/book/${readingBook.id}`} asChild>
                <Pressable className="flex-1 bg-stone-100 py-3 rounded-2xl items-center active:bg-stone-200">
                  <Text className="text-xs font-semibold text-stone-700">
                    책 정보 보기
                  </Text>
                </Pressable>
              </Link>
              <Link href="/timer" asChild>
                <Pressable className="flex-1 bg-amber-900 py-3 rounded-2xl items-center active:bg-amber-950">
                  <Text className="text-xs font-bold text-white">
                    오늘 독서 이어하기 →
                  </Text>
                </Pressable>
              </Link>
            </View>
          </View>
        )}

        {/* 빠른 독서 시작 배너 (집중 타이머) */}
        <View className="bg-amber-950 rounded-3xl p-6 shadow-md mb-6">
          <View className="flex-row items-center justify-between mb-3">
            <View className="bg-amber-900 px-3 py-1 rounded-full border border-amber-800/50">
              <Text className="text-xs font-medium text-amber-200">
                오늘의 권장 독서
              </Text>
            </View>
            <Text className="text-xs text-amber-200/80 font-mono">목표 30분</Text>
          </View>

          <Text className="text-xl font-bold text-white leading-snug">
            지금 읽고 계신 책을 펼치고{'\n'}방해 없이 몰입해 보세요
          </Text>
          <Text className="text-xs text-amber-200/90 mt-2">
            시작하면 다른 앱의 방해가 차단되고 오롯이 고전에 집중합니다.
          </Text>

          <Link href="/timer" asChild>
            <Pressable className="mt-5 bg-amber-500 active:bg-amber-600 rounded-2xl py-3.5 items-center shadow-sm">
              <Text className="text-stone-950 font-bold text-base">
                ⏳ 30분 독서 타이머 시작
              </Text>
            </Pressable>
          </Link>
        </View>

        {/* 오늘의 추천 고전 */}
        <View className="mb-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-lg font-bold text-stone-900">
              오늘의 추천 고전
            </Text>
            <Link href="/roadmap" asChild>
              <Pressable>
                <Text className="text-xs font-semibold text-amber-800">
                  전체 로드맵 보기 →
                </Text>
              </Pressable>
            </Link>
          </View>

          <View className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-sm">
            <View className="flex-row items-center gap-2 mb-2">
              <View className="bg-amber-100 px-2.5 py-0.5 rounded-full">
                <Text className="text-[11px] font-semibold text-amber-900">
                  {featuredBook.region === 'east' ? '동양 고전' : '서양 고전'}
                </Text>
              </View>
              <View className="bg-stone-100 px-2.5 py-0.5 rounded-full">
                <Text className="text-[11px] font-semibold text-stone-700">
                  {featuredBook.era}
                </Text>
              </View>
            </View>

            <Text className="text-2xl font-bold text-stone-900 mt-1">
              {featuredBook.title}
            </Text>
            <Text className="text-sm font-medium text-stone-600 mb-3">
              {featuredBook.author} · 약 {featuredBook.pageCount}쪽
            </Text>

            <Text className="text-sm text-amber-950/80 bg-amber-50/70 p-3 rounded-2xl border border-amber-200/50 mb-4 leading-relaxed font-serif">
              "{featuredBook.tagline}"
            </Text>

            <Text className="text-xs text-stone-600 leading-relaxed mb-4" numberOfLines={2}>
              {featuredBook.whyRead}
            </Text>

            <Link href={`/book/${featuredBook.id}`} asChild>
              <Pressable className="bg-stone-900 active:bg-stone-800 py-3 rounded-2xl items-center">
                <Text className="text-white text-sm font-semibold">
                  이 책의 로드맵 및 사유 질문 읽기
                </Text>
              </Pressable>
            </Link>
          </View>
        </View>

        {/* 오늘의 사유 명언 */}
        <View className="bg-stone-100/80 rounded-3xl p-5 border border-stone-200/60">
          <Text className="text-xs font-bold text-amber-800 tracking-wider uppercase mb-2">
            오늘의 사유 (思惟)
          </Text>
          <Text className="text-base text-stone-800 font-serif leading-relaxed italic">
            "{todayQuote}"
          </Text>
          <Text className="text-xs text-stone-500 mt-2 text-right">
            — 소크라테스, 《소크라테스의 변명》 中
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
