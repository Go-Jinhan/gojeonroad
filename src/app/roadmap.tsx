import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { CLASSIC_BOOKS } from '@/constants/classicsData';
import { Region } from '@/types/book';

export default function RoadmapScreen() {
  const [selectedRegion, setSelectedRegion] = useState<'all' | Region>('all');

  const filteredBooks = CLASSIC_BOOKS.filter((book) => {
    if (selectedRegion === 'all') return true;
    return book.region === selectedRegion;
  }).sort((a, b) => a.year - b.year);

  return (
    <SafeAreaView className="flex-1 bg-[#FAF8F5]" edges={['top']}>
      {/* 헤더 */}
      <View className="px-5 pt-4 pb-3">
        <Text className="text-2xl font-black text-stone-900">
          고전 완독 로드맵
        </Text>
        <Text className="text-xs text-stone-500 mt-0.5">
          인류의 사유가 발전해 온 흐름을 따라 시대순으로 읽어나갑니다.
        </Text>

        {/* 동양 / 서양 세그먼트 필터 */}
        <View className="flex-row bg-stone-200/70 p-1 rounded-2xl mt-4">
          <Pressable
            onPress={() => setSelectedRegion('all')}
            className={`flex-1 py-2 rounded-xl items-center ${
              selectedRegion === 'all' ? 'bg-white shadow-sm' : ''
            }`}>
            <Text
              className={`text-xs font-bold ${
                selectedRegion === 'all' ? 'text-amber-950' : 'text-stone-500'
              }`}>
              전체 보기
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setSelectedRegion('east')}
            className={`flex-1 py-2 rounded-xl items-center ${
              selectedRegion === 'east' ? 'bg-white shadow-sm' : ''
            }`}>
            <Text
              className={`text-xs font-bold ${
                selectedRegion === 'east' ? 'text-amber-950' : 'text-stone-500'
              }`}>
              동양 고전
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setSelectedRegion('west')}
            className={`flex-1 py-2 rounded-xl items-center ${
              selectedRegion === 'west' ? 'bg-white shadow-sm' : ''
            }`}>
            <Text
              className={`text-xs font-bold ${
                selectedRegion === 'west' ? 'text-amber-950' : 'text-stone-500'
              }`}>
              서양 고전
            </Text>
          </Pressable>
        </View>
      </View>

      {/* 타임라인 목록 */}
      <ScrollView
        className="flex-1 px-5 pt-2"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}>
        {filteredBooks.map((book, index) => {
          const isLast = index === filteredBooks.length - 1;

          return (
            <View key={book.id} className="flex-row">
              {/* 타임라인 선 & 노드 */}
              <View className="items-center mr-4" style={{ width: 28 }}>
                <View className="w-5 h-5 rounded-full bg-amber-900 border-2 border-[#FAF8F5] items-center justify-center shadow-sm z-10">
                  <View className="w-2 h-2 rounded-full bg-amber-400" />
                </View>
                {!isLast && (
                  <View className="w-0.5 flex-1 bg-stone-300 -my-1" />
                )}
              </View>

              {/* 책 카드 */}
              <View className="flex-1 pb-6">
                <Link href={`/book/${book.id}`} asChild>
                  <Pressable className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-sm active:bg-amber-50/50">
                    <View className="flex-row items-center justify-between mb-1">
                      <View className="bg-amber-100/80 px-2 py-0.5 rounded-full">
                        <Text className="text-[10px] font-semibold text-amber-900">
                          {book.era}
                        </Text>
                      </View>
                      <Text className="text-[10px] text-stone-600 font-medium">
                        {book.difficulty === 'beginner'
                          ? '입문 추천'
                          : book.difficulty === 'intermediate'
                          ? '사유 확장'
                          : '심화'}
                      </Text>
                    </View>

                    <Text className="text-lg font-bold text-stone-900 mt-1">
                      {book.title}
                    </Text>
                    <Text className="text-xs text-stone-500 font-medium mb-2">
                      {book.author} · 약 {book.pageCount}쪽
                    </Text>

                    <Text className="text-xs text-stone-700 leading-relaxed font-serif bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                      "{book.tagline}"
                    </Text>

                    <View className="flex-row justify-end mt-3">
                      <Text className="text-xs font-semibold text-amber-800">
                        자세히 보기 & 사유 질문 →
                      </Text>
                    </View>
                  </Pressable>
                </Link>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
