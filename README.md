# Learning App for German citizenship test.

Test questions have been copied from the BAMF website. Updated for Berlin, August 2024.

## State management

There are 3 screens: Lernen, Gespecherte and Prüfung. 

There is 1 static data entity: Test questions list.
There are 2 user data entities: Progress and Favorites.

Each of the screens has a slightly different progress tracking. Lernen Progress uses persistent storage by utilizing expo-storage. Gespeicherte and Prüfung Progress use memory storage by utilizing React.useState.

Each screen has its own isolated Progress tracking.

Favorites are shared across all screens. They are stored in the persistent data storage. 
