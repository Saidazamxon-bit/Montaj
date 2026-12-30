cd "$(dirname "$0")"
for f in mafia navbat chipta konkurs kurs anketa kino guruh savol avtopost; do while [ ! -f plita/${f}_Ch.json ] || { [ $f = mafia ] && [ ! -f plita/film.json ]; }; do sleep 5; done; bash yig.sh $f || echo XATO $f; done; echo HAMMASI
