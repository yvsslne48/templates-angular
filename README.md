# TP Angular 5GI : Ma Boutique

Projet Angular 21 (composants standalone, signals, services, routing) réalisé au fil des séances du cours Angular 5GI.

- **`/`** : le projet actuel, une boutique avec un catalogue et un panier.
- **`/anciens-tps`** : les TPs des premières séances, regroupés sur une seule page.
- **`/login`** : le TP formulaire (communication parent / enfant).
- **`/products`** : le TP `ng-content` (projection de contenu).
- **`/api-produits`** : le TP `HttpClient` (produits reçus d'une API).

## Lancer le projet

```bash
npm install
ng serve
```

Puis ouvrir http://localhost:4200.

---

## Architecture de la page boutique

Chaque partie de la page est un composant séparé :

```
┌──────────────────── HeaderPanier ────────────────────┐
│ Ma Boutique          panier : 3 articles - MAD557.00 │
├───────────┬──────────────────────────────────────────┤
│  Aside    │  Catalogue                               │
│           │  └── Produits (cartes)                   │
├───────────┴──────────────────────────────────────────┤
│                       Footer                         │
└──────────────────────────────────────────────────────┘
```

| Partie | Composant | Rôle |
|---|---|---|
| header + panier | `layout/header-panier` | Nom de la boutique, résumé du panier (nombre d'articles + total), bouton « Vider le panier » |
| aside | `layout/aside` | Liens de navigation (Catalogue, Anciens TPs, Login, Products, Produits API) et nombre de chaque produit dans le panier |
| catalogue | `catalogue` | Injecte `PanierService`, formulaire d'ajout / modification, recherche, contient le composant `Produits` |
| produits | `produits` | Cartes des produits, boutons « Ajouter au panier », « Modifier » et « Supprimer » |
| footer | `layout/footer` | Pied de page |

Le composant racine `App` place le header, l'aside et le footer avec une grille CSS (`grid-template-areas`). Ils sont communs à toutes les pages : seul le contenu du `<router-outlet />` change. Les couleurs et les styles partagés (`.page`, `.bloc`, `.btn`, `.badge`) sont dans `src/styles.css`. Sur un petit écran, les parties s'empilent.

## Structure des fichiers

```
src/app/
├── app.ts / app.html        Composant racine : header, aside, footer et <router-outlet />
├── app.routes.ts            Routes de l'application
├── pages/
│   ├── boutique/            Page « / » : affiche le catalogue
│   ├── anciens-tps/         Page « /anciens-tps » : regroupe les anciens TPs
│   └── api-produits/        Page « /api-produits » : TP HttpClient
├── layout/
│   ├── header-panier/       Haut de page + résumé du panier
│   ├── aside/               Colonne de gauche
│   └── footer/              Pied de page
├── catalogue/               Section catalogue
├── produits/                Cartes des produits
├── services/
│   ├── panier.ts            Service PanierService (CRUD des produits + panier)
│   ├── produit.model.ts     Interface Produit
│   ├── produits-api.ts      Service ProduitsApiService (appel de l'API)
│   └── produit-api.model.ts Interfaces des données reçues de l'API
├── login/                   TP formulaire : composant parent
├── login-form/              TP formulaire : composant enfant
├── products-holder/         TP ng-content : composant parent
├── product/                 TP ng-content : composant enfant
├── courses/                 TP signals
├── task/                    TP @if / @for (liste de tâches)
├── task-list/               Variante personnelle de la liste de tâches (non affichée)
├── header/                  TP event binding / property binding (TaskFlow)
├── home/                    TP interpolation
└── about/                   Premier composant
```

## Routing (`app.routes.ts`)

| Chemin | Composant | Description |
|---|---|---|
| `''` | `Boutique` | Page principale |
| `'anciens-tps'` | `AnciensTps` | Tous les anciens TPs |
| `'login'` | `Login` | TP formulaire |
| `'products'` | `ProductsHolder` | TP `ng-content` |
| `'api-produits'` | `ApiProduits` | TP `HttpClient` |
| `'**'` | redirection vers `''` | Une adresse inconnue renvoie vers la boutique |

---

## Les séances

### Séance 1 : composants, interpolation, event binding, property binding

- **`home`** : interpolation `{{ }}` pour afficher du texte.
- **`header`** (TaskFlow) :
  - **event binding** : `(click)="rename()"` change le titre.
  - **property binding** : `[disabled]="!canDelete"` désactive le bouton « Supprimer » tant que le titre n'a pas été renommé.
- **`task`** : boucle `@for (task of tasks; track task.id)` et condition `@if / @else` pour afficher un message quand la liste est vide.

### Séance 2 : signals (`courses`)

- **`signal()`** : une valeur réactive. On la lit avec `articles()` et on la modifie avec `.set()` ou `.update()`.
  ```ts
  articles = signal<Article[]>([...]);
  new = signal('');
  ```
- **`computed()`** : une valeur calculée à partir d'autres signals, recalculée automatiquement.
  ```ts
  availableArticles = computed(() => this.articles().filter(a => !a.bought));
  emptyStock = computed(() => this.availableArticles().length === 0);
  ```
- **`effect()`** : du code qui se relance à chaque changement d'un signal qu'il lit. Ici, il affiche les articles disponibles dans la console.
- **Ajout d'un article** : le champ texte est lié au signal `new`, et la touche Entrée (`(keyup.enter)`) appelle `addArticle()`.
- **Remarque** : chaque nouvel article reçoit un `id` unique (`articles.length + 1`). Si tous les nouveaux articles avaient le même `id`, le `track article.id` du `@for` afficherait un avertissement « duplicated keys » dans la console.

### Séance 3 : services et architecture (panier)

- **Service `PanierService`** (`services/panier.ts`), créé avec `ng g s services/panier` :
  - `@Injectable({ providedIn: 'root' })` : une seule instance partagée par toute l'application. C'est pour ça que le header, l'aside et les produits affichent toujours les mêmes chiffres.
  - `produits` : signal contenant la liste des produits du panier.
  - `ajouter(produit)` : ajoute un produit au panier.
  - `vider()` : vide le panier.
  - **`calculerTotal()`** : somme des prix des produits (`reduce`).
  - **`compterProduits()`** : nombre de chaque produit dans le panier, par exemple `{ omo: 2, tomo: 1 }`.
  - `total` et `nombreArticles` : `computed` utilisés pour l'affichage.
- **Injection du service** dans un composant :
  ```ts
  panierService = inject(PanierService);
  ```
- **Pipes** :
  - `currency: 'MAD'` affiche le total en dirhams (ex. `MAD557.00`).
  - `keyvalue` permet de parcourir l'objet retourné par `compterProduits()` avec `@for`.
- **Architecture** : la page est découpée en composants (header + panier, aside, catalogue → produits, footer), et les anciens TPs sont déplacés sur une route séparée.

### Séance 4 : formulaire et communication parent / enfant (`login`, `login-form`)

- **`[(ngModel)]`** (module `FormsModule`) : lie un champ de formulaire à un signal dans les deux sens.
- **`input()`** : le parent envoie une valeur à l'enfant, avec `[email]="email()"`.
- **`model()`** : liaison dans les deux sens entre parent et enfant, avec `[(nom)]="nom"`.
- **Recherche dans le catalogue** : `Catalogue` envoie le texte saisi à `Produits` avec `[query]="query()"`, et un `computed` filtre la liste.

### Séance 5 : projection de contenu avec `ng-content` (`products-holder`, `product`)

Le parent `ProductsHolder` contient la liste des produits (désignation, prix, quantité). Il écrit du HTML entre les balises `<app-product>`, et l'enfant `Product` décide où l'afficher.

- **Parent** (`products-holder.html`) :
  ```html
  @for (p of products; track p.id) {
    <app-product>
      <h3 p-designation>{{ p.designation }}</h3>
      <p class="prix">{{ p.prix }} DH</p>
      <p class="badge">Quantité : {{ p.qte }}</p>
    </app-product>
  }
  ```
- **Enfant** (`product.html`) :
  ```html
  <ng-content select="[p-designation]"></ng-content>
  <ng-content></ng-content>
  ```
- **`<ng-content select="[p-designation]">`** : affiche seulement l'élément qui porte l'attribut `p-designation` (le nom du produit).
- **`<ng-content>`** sans `select` : affiche tout le reste (prix et quantité).
- **Crochets** : `[p-designation]` cible un attribut, alors que `p-designation` sans crochets cible une balise `<p-designation>`.

### Séance 6 : CRUD dans un service, `input()` et `output()` (`services/panier`, `catalogue`, `produits`)

- **CRUD des produits** dans `PanierService`, sur le signal `catalogue` :

  | Opération | Méthode |
  |---|---|
  | Create | `creerProduit(nom, prix)` |
  | Read | `catalogue()` (toute la liste), `lireProduit(id)` (un produit) |
  | Update | `modifierProduit(produit)` |
  | Delete | `supprimerProduit(id)` |

  Modifier ou supprimer un produit met aussi le panier à jour. Les données sont en mémoire : elles reviennent à l'état initial quand la page est rechargée.
- **`Catalogue` (parent)** injecte le service avec `inject(PanierService)` et appelle ses méthodes.
- **`Produits` (enfant)** n'utilise pas le service. Il communique seulement avec son parent :
  - **`input()`** : le parent envoie des données à l'enfant.
  - **`output()`** : l'enfant envoie un événement au parent avec `.emit()`.
  ```ts
  produits = input<Produit[]>([]);
  supprimer = output<number>();
  ```
  ```html
  <!-- enfant -->
  <button (click)="supprimer.emit(produit.id)">Supprimer</button>

  <!-- parent -->
  <app-produits [produits]="panierService.catalogue()" (supprimer)="supprimer($event)" />
  ```

### Séance 7 : consommer une API avec `HttpClient` (`services/produits-api`, `pages/api-produits`)

API choisie : [DummyJSON](https://dummyjson.com/docs/products), une API publique et gratuite de produits de démonstration, sans clé.

- **Configuration** : `HttpClient` est un service intégré à Angular. On l'active dans `app.config.ts` avec `provideHttpClient()`.
- **Service `ProduitsApiService`** : il injecte `HttpClient` et envoie la requête `GET`.
  ```ts
  private http = inject(HttpClient);

  getProduits(limit = 12): Observable<ReponseApi> {
    return this.http.get<ReponseApi>(this.url, { params: { limit } });
  }
  ```
- **`Observable` et `subscribe()`** : la requête part seulement quand le composant appelle `subscribe()`. `next` reçoit les données, `error` traite l'échec.
- **Composant `ApiProduits`** : il appelle le service dans `ngOnInit()`, range la réponse dans des signals et affiche l'image, le nom, la catégorie, le prix et la note de chaque produit.
- **Trois états affichés** : chargement, erreur (avec un bouton « Réessayer ») et liste des produits.
- **Tests** : `HttpTestingController` simule les réponses, donc les tests n'ont pas besoin d'Internet.

---

## Remarques techniques

- **Angular 20+** : `ng g c aside` crée `aside.ts` avec une classe `Aside`. Les anciennes versions créaient `aside.component.ts` avec `AsideComponent`. Le fichier `home/home.component.ts` utilise l'ancien style et n'est pas utilisé.
- Le service s'appelle `PanierService` (et non `Panier`) pour ne pas entrer en conflit avec un composant du même nom.
- `$any($event.target).value` est utilisé dans les templates parce que la vérification stricte des types (`strictTemplates`) refuse `$event.target.value`.
