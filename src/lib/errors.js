export const AppError = class extends Error {
  code;
  constructor(e) {
    super(e);
    this.code = e;
  }
};

export const MESSAGES = {
  credentials: {
    fr: 'Adresse e-mail ou mot de passe incorrect.',
    en: 'Incorrect email address or password.',
  },
  unconfirmed: {
    fr: 'Confirmez d’abord votre adresse avec le lien reçu par e-mail.',
    en: 'First confirm your address with the link sent by email.',
  },
  exists: {
    fr: 'Un compte existe déjà avec cette adresse. Connectez-vous.',
    en: 'An account already exists for this address. Please log in.',
  },
  weak: {
    fr: 'Mot de passe trop simple. Choisissez-en un plus long.',
    en: 'Password too weak. Choose a longer one.',
  },
  rate: {
    fr: 'Trop de tentatives. Patientez quelques minutes.',
    en: 'Too many attempts. Please wait a few minutes.',
  },
  duplicate: {
    fr: 'Cette adresse de page est déjà utilisée. Choisissez-en une autre.',
    en: 'This page address is already used. Choose another.',
  },
  linked: {
    fr: 'Suppression impossible : d’autres contenus en dépendent. Déplacez-les d’abord.',
    en: 'Cannot delete: other content depends on it. Move that first.',
  },
  forbidden: {
    fr: 'Vous n’avez pas l’autorisation nécessaire. Reconnectez-vous et réessayez.',
    en: 'You do not have permission. Log in again and retry.',
  },
  quota: {
    fr: 'L’espace de démonstration du navigateur est plein. Utilisez une image plus légère.',
    en: 'The browser’s demo storage is full. Use a smaller image.',
  },
  upload: {
    fr: 'Le fichier n’a pas pu être envoyé. Vérifiez son format et sa taille.',
    en: 'The file could not be uploaded. Check its format and size.',
  },
  'demo-upload': {
    fr: 'En mode démo, seules les images peuvent être envoyées. Collez un lien pour ce fichier.',
    en: 'In demo mode only images can be uploaded. Paste a link for this file.',
  },
  'demo-email': {
    fr: 'Le mode démo n’envoie pas d’e-mail. Cette fonction s’active avec Supabase.',
    en: 'Demo mode does not send email. This works once Supabase is connected.',
  },
  unknown: {
    fr: 'L’opération a échoué. Vérifiez votre connexion et réessayez.',
    en: 'Something failed. Check your connection and try again.',
  },
};

export const errorMessage = (error) => (
  error instanceof AppError || console.error(error),
  MESSAGES[error instanceof AppError ? error.code : 'unknown'] ?? MESSAGES.unknown
);
