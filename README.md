# German Citizenship Test Learning App

Test questions have been copied from the BAMF website. Updated for Berlin, August 2024.

## State management

The app consists of three screens: Learning, Favorites, and Testing.

### Data Entities

- **Static:** Test Questions List.
- **Dynamic:** Progress (tracked separately on each screen) and Favorites (shared across screens).

### Data Storage

- **Persistent Storage:** Learning Progress and Favorites List (using expo-storage).
- **Temporary Storage:** Favorties Progress and Testing Progress (using React useState).

### Data Management

All data is preloaded at startup and managed through React Context.

### Components composition

All three screens share a similar UI but manage Progress state differently. They all utilize the same Quiz component, with state passed through props.

Since the Favorites state is shared across all screens, it is accessed directly using the `useStorage` hook.
