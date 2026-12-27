# Moja Gitara — instrukcja specyfikacji dla człowieka i AI

**TEST 30.0.0:** używaj tylko fikcyjnych danych. Podgląd nie obsługuje kont ani synchronizacji.

Moja Gitara jest narzędziem muzycznym i prywatną kartoteką instrumentów. Do pracy z kartoteką nie jest wymagany AI, klucz API ani płatna subskrypcja.

## Jak przygotować propozycję specyfikacji

1. Ustal producenta, model i wariant gitary. W pierwszej kolejności korzystaj z oficjalnego katalogu producenta; jeśli dostępna jest tylko dokumentacja sprzedawcy, podaj to w polu `source`.
2. Rozróżnij rok produkcji egzemplarza (`year`) i rok/wersję katalogu (`catalogueYear`). Nie zgaduj rocznika, materiału, przetwornika czy osprzętu. Jeśli niepewność jest ważna, opisz ją w `source`.
3. Zapisz plik JSON z jednym obiektem instrumentu. Format opisuje statyczny [schemat JSON](guitar-ai-import.schema.json), a [przykład](guitar-ai-example.json) zawiera fikcyjne dane. Używaj dokładnie angielskich nazw kluczy, z polskimi lub oryginalnymi wartościami tekstowymi. Nie dodawaj identyfikatora; nada go aplikacja. Wartości maksymalnie 250 znaków z wyjątkiem `source`, `catalogueUrl` i `generalSpec` (1000 znaków).
4. **Nie podawaj** danych osobowych, numeru seryjnego, adresu właściciela, e-maila, ceny zakupu, faktury, prywatnych notatek, ścieżek lokalnych, nagrań ani dokumentów. Używaj tylko zwykłych publicznych adresów HTTPS bez danych logowania.
5. Otwórz Moje instrumenty → Uzupełnij specyfikację z pomocą AI → Wczytaj specyfikację AI (JSON). Program sprawdzi plik i pokaże dokładny podgląd tekstowych pól przed dodaniem nowej pozycji. Jeśli to instrument istniejący w kartotece, nie dodawaj duplikatu: uzupełnij jego dane ręcznie po porównaniu propozycji.
6. Sprawdź każdy parametr i dopiero wtedy wybierz „Wczytaj pokazane dane”. Import nie uruchamia kodu ani zewnętrznych usług, nie modyfikuje innych instrumentów i nie udostępnia niczego publicznie. Stan gościa pozostaje w oddzielnej pamięci tego podglądu na danym urządzeniu.

## Pola

- `maker`, `model`, `type`, `variant`: identyfikacja.
- `year`, `catalogueYear`, `catalogueUrl`, `source`: dane katalogowe i pewność; URL musi być publicznym HTTPS.
- `body`, `top`, `back`, `sides`, `bracing`, `neck`, `fretboard`, `scaleLength`, `nutWidth`, `frets`, `finish`: budowa.
- `bridge`, `tuners`, `pickups`, `electronics`, `strings`, `tuning`: osprzęt i ustawienia katalogowe.
- `generalSpec`: krótkie techniczne uzupełnienie.
- Wymagane co najmniej jedno z `maker`, `model` lub `type`. Puste lub nieznane wartości pomiń.

## Gotowy prompt

> Przeczytaj tę instrukcję oraz schemat guitar-ai-import.schema.json. Pomóż wypełnić specyfikację mojej gitary na podstawie oficjalnego katalogu producenta. Jeśli informacji nie można potwierdzić, pomiń pole albo opisz niepewność w source. Nie dodawaj danych prywatnych ani numeru seryjnego. Zwróć wyłącznie poprawny JSON zgodny ze schematem, bez wykonywalnego kodu.

Wersja schematu `guitar-ai-spec-v1`; plik maksymalnie 256 KiB. W tej wersji AI nie łączy się z kontem, serwerami aplikacji ani z kontaktami.
