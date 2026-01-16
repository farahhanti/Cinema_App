import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import type { ImageSourcePropType } from "react-native";
import { colors, typography, spacing } from "@/constants/theme";
import { Heart, Clock, Star } from "lucide-react-native";
import type { Movie } from "@/types/models";

type Props = {
  movie: Movie;
  isFavorite?: boolean;
  onFavoritePress?: () => void;
  onPress?: () => void;
};

export function MovieCard({
  movie,
  isFavorite = false,
  onFavoritePress,
  onPress,
}: Props) {
  const poster: ImageSourcePropType =
    typeof movie.poster === "string" ? { uri: movie.poster } : movie.poster;

  return (
    <TouchableOpacity style={s.container} onPress={onPress} activeOpacity={0.8}>
      <Image source={poster} style={s.poster} />

      <TouchableOpacity
        style={s.fav}
        onPress={(e) => {
          e.stopPropagation();
          onFavoritePress?.();
        }}
        activeOpacity={0.7}
      >
        <Heart
          size={20}
          color={isFavorite ? colors.primary : colors.text}
          fill={isFavorite ? colors.primary : "none"}
        />
      </TouchableOpacity>

      {movie.status === "coming-soon" && (
        <View style={s.badge}>
          <Text style={s.badgeText}>Bientôt</Text>
        </View>
      )}

      <View style={s.info}>
        <Text style={s.title} numberOfLines={1}>
          {movie.title}
        </Text>

        <View style={s.meta}>
          <View style={s.row}>
            <Star size={14} color={colors.accent} fill={colors.accent} />
            <Text style={s.metaText}>{movie.rating.toFixed(1)}</Text>
          </View>

          <View style={s.row}>
            <Clock size={14} color={colors.textSecondary} />
            <Text style={s.metaText}>{movie.duration} min</Text>
          </View>
        </View>

        <Text style={s.genres} numberOfLines={1}>
          {movie.genres.join(", ")}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  container: { width: 160, marginRight: spacing.md, marginBottom: spacing.md },
  poster: {
    width: 160,
    height: 240,
    borderRadius: 12,
    backgroundColor: colors.backgroundCard,
  },
  fav: {
    position: "absolute",
    top: spacing.sm,
    right: spacing.sm,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: spacing.sm,
    left: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  badgeText: {
    color: colors.text,
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  info: { marginTop: spacing.sm },
  title: { ...typography.h5, color: colors.text, marginBottom: 4 },
  meta: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: 4 },
  row: { flexDirection: "row", alignItems: "center", gap: 4 },
  metaText: { ...typography.caption, color: colors.textSecondary },
  genres: { ...typography.caption, color: colors.textMuted },
});
