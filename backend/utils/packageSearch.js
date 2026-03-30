const SEARCHABLE_FIELDS = ['title', 'description', 'category', 'highlights'];
const MAX_SEARCH_TOKENS = 8;
const MIN_TOKEN_LENGTH = 2;

const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const normalizeSearchInput = rawSearch => {
   if (typeof rawSearch !== 'string') {
      return '';
   }

   return rawSearch.trim().replace(/\s+/g, ' ');
};

const tokenizeSearchInput = normalizedSearch => {
   const tokens = normalizedSearch
      .toLowerCase()
      .split(/\s+/)
      .filter(token => token.length >= MIN_TOKEN_LENGTH);

   return Array.from(new Set(tokens)).slice(0, MAX_SEARCH_TOKENS);
};

const buildFieldClauses = pattern => {
   return SEARCHABLE_FIELDS.map(field => ({
      [field]: {
         $regex: pattern,
         $options: 'i',
      },
   }));
};

export const buildPackageSearchFilter = rawSearch => {
   const normalizedSearch = normalizeSearchInput(rawSearch);

   if (!normalizedSearch) {
      return {
         normalizedSearch: '',
         searchFilter: null,
      };
   }

   const phrasePattern = escapeRegex(normalizedSearch).replace(/\s+/g, '\\s+');
   const exactTitlePattern = `^${phrasePattern}$`;
   const searchTokens = tokenizeSearchInput(normalizedSearch);

   const exactTitleClause = {
      title: {
         $regex: exactTitlePattern,
         $options: 'i',
      },
   };

   const phraseClause = {
      $or: buildFieldClauses(phrasePattern),
   };

   const tokenAndClause = searchTokens.length > 0
      ? {
         $and: searchTokens.map(token => ({
            $or: buildFieldClauses(escapeRegex(token)),
         })),
      }
      : null;

   const searchFilter = {
      $or: [
         exactTitleClause,
         phraseClause,
         ...(tokenAndClause ? [tokenAndClause] : []),
      ],
   };

   return {
      normalizedSearch,
      searchFilter,
   };
};
