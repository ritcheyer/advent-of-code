import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { registry } from './src/years';
import { colors } from './src/theme';

interface Results {
  part1: string;
  part2: string;
  part1Correct?: boolean;
  part2Correct?: boolean;
  missingInput?: boolean;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Screen />
    </SafeAreaProvider>
  );
}

function Screen() {
  const years = registry.getYears();
  const [chosenYear, setChosenYear] = useState<number | null>(null);
  // Default to the most recent year
  const selectedYear = chosenYear ?? years[years.length - 1];
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [useExample, setUseExample] = useState(true);
  const [results, setResults] = useState<Results | null>(null);

  const selectYear = (year: number) => {
    setChosenYear(year);
    setSelectedDay(null);
    setResults(null);
  };

  const runSolution = (day: number) => {
    const solution = registry.getSolution(selectedYear, day);
    if (!solution) return;

    setSelectedDay(day);

    // Inputs are not committed, so they may not have been fetched yet
    if (!registry.hasInput(selectedYear, day, useExample)) {
      setResults({ part1: '-', part2: '-', missingInput: true });
      return;
    }

    const input = registry.getInput(selectedYear, day, useExample);

    try {
      const part1 = String(solution.part1(input));
      const part2 = String(solution.part2(input));

      // Check against expected example answers
      let part1Correct: boolean | undefined;
      let part2Correct: boolean | undefined;

      if (useExample) {
        const expected = registry.getExpected(selectedYear, day);
        if (expected.part1 !== undefined) {
          part1Correct = part1 === String(expected.part1);
        }
        if (expected.part2 !== undefined) {
          part2Correct = part2 === String(expected.part2);
        }
      }

      setResults({ part1, part2, part1Correct, part2Correct });
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      setResults({ part1: 'Error', part2: 'Error' });
    }
  };

  const getVerificationIcon = (correct?: boolean) => {
    if (correct === undefined) return '';
    return correct ? ' ✅' : ' ❌';
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.title}>Advent of Code {selectedYear}</Text>
        <Text style={styles.subtitle}>React Native Edition</Text>
      </View>

      {/* Year Selector */}
      <View style={styles.yearsRow}>
        {years.map((year) => (
          <TouchableOpacity
            key={year}
            style={[styles.yearButton, selectedYear === year && styles.dayButtonSelected]}
            onPress={() => selectYear(year)}
          >
            <Text
              style={[styles.dayButtonText, selectedYear === year && styles.dayButtonTextSelected]}
            >
              {year}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Example Toggle */}
      <View style={styles.toggleContainer}>
        <Text style={[styles.toggleLabel, !useExample && styles.toggleLabelActive]}>
          Real Input
        </Text>
        <Switch
          value={useExample}
          onValueChange={setUseExample}
          trackColor={{ false: colors.track, true: colors.highlight }}
          thumbColor={useExample ? colors.background : colors.text}
        />
        <Text style={[styles.toggleLabel, useExample && styles.toggleLabelActive]}>Example</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.daysGrid}>
          {registry.getDays(selectedYear).map((day) => (
            <TouchableOpacity
              key={day}
              style={[styles.dayButton, selectedDay === day && styles.dayButtonSelected]}
              onPress={() => runSolution(day)}
            >
              <Text
                style={[styles.dayButtonText, selectedDay === day && styles.dayButtonTextSelected]}
              >
                {day}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {selectedDay && results && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>
              Day {selectedDay} {useExample ? '(Example)' : '(Real)'}
            </Text>
            <View style={styles.resultBox}>
              <Text style={styles.resultLabel}>Part 1:</Text>
              <Text style={styles.resultValue}>
                {results.part1}
                {getVerificationIcon(results.part1Correct)}
              </Text>
            </View>
            <View style={styles.resultBox}>
              <Text style={styles.resultLabel}>Part 2:</Text>
              <Text style={styles.resultValue}>
                {results.part2}
                {getVerificationIcon(results.part2Correct)}
              </Text>
            </View>
            {results.missingInput && (
              <Text style={styles.hint}>
                💡 No {useExample ? 'example' : 'real'} input yet. Add it to years/{selectedYear}
                /day
                {String(selectedDay).padStart(2, '0')}/{useExample ? 'example.ts' : 'input.ts'}{' '}
                (scripts/fetch-input.sh fetches real inputs).
              </Text>
            )}
            {useExample && !results.missingInput && (
              <Text style={styles.hint}>
                💡 Fill in expected answers in years/{selectedYear}/day
                {String(selectedDay).padStart(2, '0')}/example.ts
              </Text>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: 40,
    fontWeight: 'normal',
    color: colors.accent,
    textShadowColor: colors.accent,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: colors.text,
    marginTop: 4,
  },
  yearsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  yearButton: {
    paddingHorizontal: 16,
    height: 40,
    borderRadius: 8,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  toggleLabel: {
    fontSize: 14,
    color: colors.textMuted,
  },
  toggleLabelActive: {
    color: colors.highlight,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  dayButton: {
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  dayButtonSelected: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  dayButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  dayButtonTextSelected: {
    color: colors.background,
  },
  resultsContainer: {
    marginTop: 24,
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.highlight,
    marginBottom: 16,
  },
  resultBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  resultLabel: {
    fontSize: 16,
    color: colors.text,
    marginRight: 8,
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.accent,
    fontFamily: 'monospace',
  },
  hint: {
    marginTop: 12,
    fontSize: 12,
    color: colors.textMuted,
    fontStyle: 'italic',
  },
});
