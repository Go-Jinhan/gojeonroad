import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { useReadingStore } from '@/stores/useReadingStore';
import { CLASSIC_BOOKS } from '@/constants/classicsData';

export default function LibraryScreen() {
  const [activeTab, setActiveTab] = useState<'reading' | 'completed' | 'wishlist'>('reading');
  const [viewMode, setViewMode] = useState<'list' | 'shelf'>('list');

  const { currentReading, completedList, wishlist } = useReadingStore();

  // 읽는 중 도서
  const readingBook = currentReading
    ? CLASSIC_BOOKS.find((b) => b.id === currentReading.bookId)
    : null;

  // 완독 도서 목록
  const completedBooks = completedList
    .map((item) => ({
      ...item,
      book: CLASSIC_BOOKS.find((b) => b.id === item.bookId),
    }))
    .filter((item) => item.book !== undefined);

  // 보관함(읽고 싶은 책) 도서 목록
  const wishlistBooks = wishlist
    .map((id) => CLASSIC_BOOKS.find((b) => b.id === id))
    .filter((b) => b !== undefined);

  return (
    <SafeAreaView className="flex-1 bg-[#FAF8F5]" edges={['top']}>
      {/* 헤더 */}
      <View className="px-5 pt-4 pb-3">
        <Text className="text-2xl font-black text-stone-900">
          서재 (書齋)
        </Text>
        <Text className="text-xs text-stone-500 mt-0.5">
          읽은 고전의 발자취와 완독의 기록
        </Text>
      </View>

      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}>
        
        {/* 상단 나의 독서 성취 지표 */}
        <View className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-sm mt-2 mb-6">
          <Text className="text-[11px] font-bold text-amber-900 uppercase tracking-wider mb-2">
            누적 독서 기록
          </Text>
          <View className="flex-row divide-x divide-stone-200">
            <View className="flex-1 items-center py-1">
              <Text className="text-2xl font-black text-stone-900">
                {completedList.length}
              </Text>
              <Text className="text-[11px] text-stone-500 mt-0.5">완독한 고전</Text>
            </View>
            <View className="flex-1 items-center py-1">
              <Text className="text-2xl font-black text-amber-900">180분</Text>
              <Text className="text-[11px] text-stone-500 mt-0.5">누적 몰입 시간</Text>
            </View>
            <View className="flex-1 items-center py-1">
              <Text className="text-2xl font-black text-stone-900">
                {currentReading ? 1 : 0}
              </Text>
              <Text className="text-[11px] text-stone-500 mt-0.5">읽는 중</Text>
            </View>
          </View>
        </View>

        {/* 서재 뷰 컨트롤 바 */}
        <View className="flex-row items-center justify-between mb-3 px-1">
          <Text className="text-sm font-bold text-stone-900">
            서재 컬렉션
          </Text>

          {/* 목록형 vs 책장형 뷰 토글 */}
          <View className="flex-row bg-stone-200/70 p-0.5 rounded-xl">
            <Pressable
              onPress={() => setViewMode('list')}
              className={`px-3 py-1 rounded-lg ${
                viewMode === 'list' ? 'bg-white shadow-xs' : ''
              }`}>
              <Text
                className={`text-[11px] font-bold ${
                  viewMode === 'list' ? 'text-stone-900' : 'text-stone-500'
                }`}>
                목록형
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setViewMode('shelf')}
              className={`px-3 py-1 rounded-lg ${
                viewMode === 'shelf' ? 'bg-white shadow-xs' : ''
              }`}>
              <Text
                className={`text-[11px] font-bold ${
                  viewMode === 'shelf' ? 'text-stone-900' : 'text-stone-500'
                }`}>
                책장형
              </Text>
            </Pressable>
          </View>
        </View>

        {/* 탭 필터: 읽는 중 / 완독 / 보관함 */}
        <View className="flex-row bg-stone-200/60 p-1 rounded-2xl mb-4">
          <Pressable
            onPress={() => setActiveTab('reading')}
            className={`flex-1 py-2 rounded-xl items-center ${
              activeTab === 'reading' ? 'bg-white shadow-xs' : ''
            }`}>
            <Text
              className={`text-xs font-bold ${
                activeTab === 'reading' ? 'text-amber-950' : 'text-stone-500'
              }`}>
              읽는 중 ({currentReading ? 1 : 0})
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('completed')}
            className={`flex-1 py-2 rounded-xl items-center ${
              activeTab === 'completed' ? 'bg-white shadow-xs' : ''
            }`}>
            <Text
              className={`text-xs font-bold ${
                activeTab === 'completed' ? 'text-amber-950' : 'text-stone-500'
              }`}>
              완독 ({completedList.length})
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('wishlist')}
            className={`flex-1 py-2 rounded-xl items-center ${
              activeTab === 'wishlist' ? 'bg-white shadow-xs' : ''
            }`}>
            <Text
              className={`text-xs font-bold ${
                activeTab === 'wishlist' ? 'text-amber-950' : 'text-stone-500'
              }`}>
              보관함 ({wishlist.length})
            </Text>
          </Pressable>
        </View>

        {/* 1. 읽는 중인 도서 뷰 */}
        {activeTab === 'reading' && (
          <View>
            {readingBook && currentReading ? (
              viewMode === 'list' ? (
                // 목록형 카드
                <Link href={`/book/${readingBook.id}`} asChild>
                  <Pressable className="bg-white rounded-3xl p-5 border border-amber-200/80 shadow-sm active:bg-amber-50/50">
                    <View className="flex-row justify-between items-center mb-1.5">
                      <View className="bg-amber-100 px-2.5 py-0.5 rounded-full">
                        <Text className="text-[10px] font-bold text-amber-900">
                          {currentReading.daysReading}일째 독서 중
                        </Text>
                      </View>
                      <Text className="text-xs font-bold text-amber-800">
                        {currentReading.progressPercent}%
                      </Text>
                    </View>
                    <Text className="text-xl font-bold text-stone-900 mt-1">
                      {readingBook.title}
                    </Text>
                    <Text className="text-xs text-stone-500 mb-3">
                      {readingBook.author} · {currentReading.currentPage}p / {currentReading.totalPage}p
                    </Text>

                    <View className="w-full bg-stone-100 h-2 rounded-full overflow-hidden mb-4">
                      <View
                        className="bg-amber-800 h-full rounded-full"
                        style={{ width: `${currentReading.progressPercent}%` }}
                      />
                    </View>

                    <Link href="/timer" asChild>
                      <Pressable className="bg-amber-900 py-3 rounded-2xl items-center active:bg-amber-950">
                        <Text className="text-xs font-bold text-white">
                          오늘 독서 이어하기 →
                        </Text>
                      </Pressable>
                    </Link>
                  </Pressable>
                </Link>
              ) : (
                // 책장형(그리드) 뷰
                <View className="flex-row flex-wrap gap-4">
                  <Link href={`/book/${readingBook.id}`} asChild>
                    <Pressable className="w-40 bg-white rounded-2xl p-3 border border-amber-200 shadow-sm">
                      <View className="h-32 bg-amber-900 rounded-xl items-center justify-center p-3 mb-2 shadow-xs">
                        <Text className="text-white text-xs font-bold text-center font-serif leading-snug">
                          {readingBook.title}
                        </Text>
                        <Text className="text-amber-200 text-[10px] mt-1.5 font-medium">
                          {readingBook.author}
                        </Text>
                      </View>
                      <View className="flex-row justify-between items-center">
                        <Text className="text-[10px] text-stone-500">진행률</Text>
                        <Text className="text-[10px] font-bold text-amber-800">
                          {currentReading.progressPercent}%
                        </Text>
                      </View>
                    </Pressable>
                  </Link>
                </View>
              )
            ) : (
              <View className="bg-white rounded-3xl p-8 items-center border border-stone-200 mt-2">
                <Text className="text-stone-400 text-sm">
                  현재 읽고 있는 고전이 없습니다.
                </Text>
                <Link href="/roadmap" asChild>
                  <Pressable className="mt-3 bg-amber-900 px-5 py-2.5 rounded-xl">
                    <Text className="text-white text-xs font-bold">
                      로드맵에서 읽을 책 고르기
                    </Text>
                  </Pressable>
                </Link>
              </View>
            )}
          </View>
        )}

        {/* 2. 완독한 도서 뷰 */}
        {activeTab === 'completed' && (
          <View>
            {completedBooks.length > 0 ? (
              viewMode === 'list' ? (
                // 목록형
                <View className="gap-y-3">
                  {completedBooks.map(({ book, completedAt, totalMinutes }) => (
                    <Link key={book!.id} href={`/book/${book!.id}`} asChild>
                      <Pressable className="bg-white rounded-3xl p-4 border border-stone-200 shadow-sm active:bg-stone-50">
                        <View className="flex-row justify-between items-center mb-1">
                          <View className="bg-emerald-100 px-2.5 py-0.5 rounded-full">
                            <Text className="text-[10px] font-bold text-emerald-900">
                              ✓ 완독 완료
                            </Text>
                          </View>
                          <Text className="text-[10px] text-stone-500">
                            {completedAt} 완독
                          </Text>
                        </View>
                        <Text className="text-base font-bold text-stone-900 mt-1">
                          {book!.title}
                        </Text>
                        <Text className="text-xs text-stone-500">
                          {book!.author} · 총 {totalMinutes}분 몰입
                        </Text>
                      </Pressable>
                    </Link>
                  ))}
                </View>
              ) : (
                // 책장형
                <View className="flex-row flex-wrap gap-4">
                  {completedBooks.map(({ book, completedAt }) => (
                    <Link key={book!.id} href={`/book/${book!.id}`} asChild>
                      <Pressable className="w-40 bg-white rounded-2xl p-3 border border-stone-200 shadow-sm">
                        <View className="h-32 bg-emerald-950 rounded-xl items-center justify-center p-3 mb-2 shadow-xs">
                          <View className="bg-amber-400 w-5 h-5 rounded-full items-center justify-center mb-1.5 shadow-xs">
                            <Text className="text-[10px] text-stone-900 font-bold">★</Text>
                          </View>
                          <Text className="text-white text-xs font-bold text-center font-serif leading-snug">
                            {book!.title}
                          </Text>
                        </View>
                        <Text className="text-[10px] text-stone-500 text-center">
                          {completedAt} 완독
                        </Text>
                      </Pressable>
                    </Link>
                  ))}
                </View>
              )
            ) : (
              <View className="bg-white rounded-3xl p-8 items-center border border-stone-200 mt-2">
                <Text className="text-stone-400 text-sm">
                  아직 완독한 책이 없습니다.
                </Text>
              </View>
            )}
          </View>
        )}

        {/* 3. 보관함 뷰 */}
        {activeTab === 'wishlist' && (
          <View className="gap-y-3">
            {wishlistBooks.map((book) => (
              <Link key={book!.id} href={`/book/${book!.id}`} asChild>
                <Pressable className="bg-white rounded-3xl p-4 border border-stone-200 shadow-sm active:bg-stone-50">
                  <View className="flex-row justify-between items-center mb-1">
                    <View className="bg-stone-100 px-2 py-0.5 rounded-full">
                      <Text className="text-[10px] font-semibold text-stone-600">
                        {book!.era}
                      </Text>
                    </View>
                    <Text className="text-[10px] text-amber-800 font-semibold">
                      책 정보 보기 →
                    </Text>
                  </View>
                  <Text className="text-base font-bold text-stone-900">
                    {book!.title}
                  </Text>
                  <Text className="text-xs text-stone-500">
                    {book!.author} · 약 {book!.pageCount}쪽
                  </Text>
                </Pressable>
              </Link>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
