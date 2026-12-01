# Sécurité : état au 1er décembre 2026

Contrôle fait avec les conseils de sécurité et de performance de Supabase, et une vérification de la RLS sur chaque table.

## Ce qui est en place
- RLS activée sur les 9 tables du schéma `public`, avec au moins une règle chacune.
- Aucun accès en lecture pour le rôle `anon` sur les tables.
- Secrets Strava et clé de chiffrement des jetons dans les paramètres Supabase, jamais dans le dépôt (`scripts/check_secrets.py` en CI).

## Risque accepté (voulu)
- `cadenzo_get` et `cadenzo_put` sont exécutables sans connexion. C'est le principe de la synchro par code de liaison : la table `cadenzo_sync` est fermée, on ne lit ou écrit une ligne qu'avec son identifiant aléatoire (20 à 80 caractères) et les données sont déjà chiffrées sur l'appareil. Ne pas révoquer : la synchro s'arrêterait.

## Reste à faire côté propriétaire (hors de portée du code)
1. **Mots de passe compromis** : Supabase › Authentication › Password security › activer « Leaked password protection ». Réglage proposé selon le plan Supabase (offre Pro).
2. **Limite Strava à 10 athlètes** : tant que l'application Strava n'a pas passé la revue « Developer Program », seuls 10 athlètes peuvent se connecter. Demander l'augmentation de limite sur strava.com/settings/api avant d'ouvrir à d'autres personnes.
3. **Sauvegardes** : l'offre gratuite de Supabase n'a pas de sauvegarde automatique. Faire un export régulier (`supabase db dump`) ou passer à l'offre Pro.
4. **Historique git** : aucun secret n'est détecté dans l'historique actuel. Réécrire l'historique n'est utile que si un secret y est trouvé.

## Performance
- Index `cadenzo_segment_efforts_user_activity_idx` jamais utilisé : sans effet à ce volume, à revoir plus tard.
