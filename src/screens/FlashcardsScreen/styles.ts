import {StyleSheet} from 'react-native';
import {EdgeInsets} from 'react-native-safe-area-context';

import type {Theme} from '../../utils/types';

export const createStyles = (theme: Theme, insets: EdgeInsets) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    container: {
      flexGrow: 1,
      padding: theme.spacing.m,
      paddingBottom: theme.spacing.m + insets.bottom,
    },
    header: {
      marginBottom: theme.spacing.l,
    },
    title: {
      ...theme.fonts.headlineSmall,
      color: theme.colors.onBackground,
    },
    subtitle: {
      ...theme.fonts.bodyMedium,
      color: theme.colors.onSurfaceVariant,
      marginTop: theme.spacing.xs,
    },
    deckList: {
      gap: theme.spacing.sm,
    },
    deck: {
      backgroundColor: theme.colors.surface,
      borderWidth: theme.stroke.sm,
      borderColor: theme.colors.surfaceVariant,
      borderRadius: theme.radius.m,
      padding: theme.spacing.m,
    },
    deckPressed: {
      opacity: 0.7,
    },
    deckRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: theme.spacing.s,
    },
    deckTitle: {
      ...theme.fonts.titleMedium,
      color: theme.colors.onSurface,
      flex: 1,
    },
    deckMeta: {
      ...theme.fonts.bodySmall,
      color: theme.colors.onSurfaceVariant,
      marginTop: theme.spacing.xs,
    },
    bar: {
      height: 6,
      borderRadius: 3,
      backgroundColor: theme.colors.surfaceVariant,
      overflow: 'hidden',
      marginTop: theme.spacing.s,
    },
    barFill: {
      height: '100%',
      backgroundColor: theme.colors.primary,
    },
    studyTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: theme.spacing.s,
      marginBottom: theme.spacing.s,
    },
    backButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.xs,
      paddingVertical: theme.spacing.xs,
      paddingRight: theme.spacing.s,
    },
    backLabel: {
      ...theme.fonts.labelLarge,
      color: theme.colors.primary,
    },
    studyTitle: {
      ...theme.fonts.titleMedium,
      color: theme.colors.onSurface,
      flex: 1,
      textAlign: 'center',
    },
    counter: {
      ...theme.fonts.labelMedium,
      color: theme.colors.onSurfaceVariant,
    },
    card: {
      flexGrow: 1,
      minHeight: 280,
      backgroundColor: theme.colors.surfaceContainerHighest,
      borderWidth: theme.stroke.sm,
      borderColor: theme.colors.surfaceVariant,
      borderRadius: theme.radius.l,
      padding: theme.spacing.l,
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.m,
    },
    term: {
      ...theme.fonts.headlineMedium,
      color: theme.colors.onSurface,
      textAlign: 'center',
    },
    divider: {
      width: 48,
      height: 2,
      borderRadius: 1,
      backgroundColor: theme.colors.primary,
    },
    definition: {
      ...theme.fonts.bodyLarge,
      color: theme.colors.onSurface,
      textAlign: 'center',
    },
    hint: {
      ...theme.fonts.bodySmall,
      color: theme.colors.onSurfaceVariant,
      textAlign: 'center',
      marginTop: theme.spacing.s,
    },
    actions: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
      marginTop: theme.spacing.m,
    },
    action: {
      flex: 1,
    },
    summary: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.m,
    },
    summaryTitle: {
      ...theme.fonts.headlineSmall,
      color: theme.colors.onBackground,
      textAlign: 'center',
    },
    summaryText: {
      ...theme.fonts.bodyLarge,
      color: theme.colors.onSurfaceVariant,
      textAlign: 'center',
    },
  });
