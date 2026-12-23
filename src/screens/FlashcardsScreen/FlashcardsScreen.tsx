import React, {useContext, useState} from 'react';
import {Pressable, ScrollView, View} from 'react-native';

import {observer} from 'mobx-react';
import {Button, Text} from 'react-native-paper';
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';

import {ChevronLeftLgIcon, ChevronRightIcon} from '../../assets/icons';
import {
  decks,
  orderForStudy,
  type Flashcard,
  type FlashcardDeck,
} from '../../flashcards/cards';
import {flashcardsProgress} from '../../flashcards/progressStore';
import {useTheme} from '../../hooks';
import {t} from '../../locales';
import {L10nContext} from '../../utils';

import {createStyles} from './styles';

export const FlashcardsScreen: React.FC = observer(() => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const styles = createStyles(theme, insets);
  const l10n = useContext(L10nContext);
  const copy = l10n.flashcards;

  const [deck, setDeck] = useState<FlashcardDeck | null>(null);
  const [queue, setQueue] = useState<Flashcard[]>([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [roundKnown, setRoundKnown] = useState(0);

  // Start a round with the cards still to learn first.
  const startRound = (next: FlashcardDeck) => {
    setDeck(next);
    setQueue(orderForStudy(next.cards, flashcardsProgress.known));
    setIndex(0);
    setRevealed(false);
    setRoundKnown(0);
  };

  const answer = (known: boolean) => {
    const card = queue[index];
    if (!card) {
      return;
    }
    if (known) {
      flashcardsProgress.markKnown(card.id);
      setRoundKnown(count => count + 1);
    } else {
      flashcardsProgress.markLearning(card.id);
    }
    setRevealed(false);
    setIndex(next => next + 1);
  };

  if (!deck) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>{copy.title}</Text>
            <Text style={styles.subtitle}>{copy.subtitle}</Text>
          </View>
          <View style={styles.deckList}>
            {decks.map(item => {
              const known = flashcardsProgress.knownCount(item.cards);
              const total = item.cards.length;
              const percent = total ? Math.round((known / total) * 100) : 0;
              return (
                <Pressable
                  key={item.id}
                  testID={`flashcard-deck-${item.id}`}
                  accessibilityRole="button"
                  accessibilityLabel={item.subject}
                  onPress={() => startRound(item)}
                  style={({pressed}) => [
                    styles.deck,
                    pressed && styles.deckPressed,
                  ]}>
                  <View style={styles.deckRow}>
                    <Text style={styles.deckTitle}>{item.subject}</Text>
                    <ChevronRightIcon
                      width={20}
                      height={20}
                      stroke={theme.colors.onSurfaceVariant}
                    />
                  </View>
                  <Text style={styles.deckMeta}>
                    {t(copy.knownOf, {known, total})}
                  </Text>
                  <View style={styles.bar}>
                    <View style={[styles.barFill, {width: `${percent}%`}]} />
                  </View>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const done = index >= queue.length;
  const card = queue[index];
  const roundPercent = queue.length
    ? Math.round((index / queue.length) * 100)
    : 0;

  if (done || !card) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <View style={styles.container}>
          <View style={styles.summary}>
            <Text style={styles.summaryTitle}>{copy.roundComplete}</Text>
            <Text style={styles.summaryText}>
              {t(copy.roundSummary, {known: roundKnown, total: queue.length})}
            </Text>
            <Button
              mode="contained"
              onPress={() => startRound(deck)}
              testID="flashcard-again">
              {copy.studyAgain}
            </Button>
            <Button
              mode="outlined"
              onPress={() => setDeck(null)}
              testID="flashcard-choose">
              {copy.chooseSubject}
            </Button>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.studyTop}>
          <Pressable
            testID="flashcard-back"
            accessibilityRole="button"
            accessibilityLabel={copy.back}
            onPress={() => setDeck(null)}
            style={styles.backButton}>
            <ChevronLeftLgIcon
              width={20}
              height={20}
              stroke={theme.colors.primary}
            />
            <Text style={styles.backLabel}>{copy.back}</Text>
          </Pressable>
          <Text style={styles.studyTitle}>{deck.subject}</Text>
          <Text style={styles.counter}>
            {index + 1} / {queue.length}
          </Text>
        </View>

        <View style={styles.bar}>
          <View style={[styles.barFill, {width: `${roundPercent}%`}]} />
        </View>

        <Pressable
          testID="flashcard-card"
          accessibilityRole="button"
          accessibilityLabel={revealed ? copy.hideAnswer : copy.showAnswer}
          onPress={() => setRevealed(value => !value)}
          style={[styles.card, {marginTop: theme.spacing.m}]}>
          <Text style={styles.term}>{card.term}</Text>
          {revealed && (
            <>
              <View style={styles.divider} />
              <Text style={styles.definition}>{card.definition}</Text>
            </>
          )}
        </Pressable>
        <Text style={styles.hint}>
          {revealed ? copy.tapToHide : copy.tapToReveal}
        </Text>

        <View style={styles.actions}>
          <Button
            mode="outlined"
            disabled={!revealed}
            onPress={() => answer(false)}
            style={styles.action}
            testID="flashcard-learning">
            {copy.stillLearning}
          </Button>
          <Button
            mode="contained"
            disabled={!revealed}
            onPress={() => answer(true)}
            style={styles.action}
            testID="flashcard-known">
            {copy.gotIt}
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
});
