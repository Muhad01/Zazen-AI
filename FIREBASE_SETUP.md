# Firebase Firestore Security Rules

To secure your user data in Firebase, add these rules to your Firestore Security Rules in the Firebase Console:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read and write their own profile data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Default rule: deny all other access
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

## Setup Instructions:

1. Go to your Firebase Console
2. Select your project (zazen-7dfa1)
3. Navigate to Firestore Database
4. Go to the "Rules" tab
5. Replace the default rules with the rules above
6. Click "Publish"

These rules ensure that:
- Users can only access their own profile data
- Authentication is required for all operations
- All other database access is denied by default

## Troubleshooting Offline Errors:

If you encounter "Failed to get document because the client is offline" errors:

### Common Causes:
1. **Network connectivity issues**
2. **Firewall blocking Firebase connections**
3. **Development environment network restrictions**
4. **Adblockers blocking Firebase requests**

### Solutions:
1. **Check Internet Connection**: Ensure stable internet connectivity
2. **Disable Adblockers**: Some adblockers may block Firebase requests
3. **Firewall Settings**: Ensure your firewall allows connections to:
   - `*.firebaseapp.com`
   - `*.googleapis.com`
   - `*.google.com`

4. **Network Reset**: Try refreshing the page or restarting your development server

### Offline Support Features:
The app now includes:
- **Automatic offline detection** with visual indicators
- **Local storage fallback** for user profile data
- **Automatic sync** when connection is restored
- **Graceful error handling** for offline scenarios

### Manual Testing:
1. Open browser DevTools
2. Go to Network tab
3. Set to "Offline" mode
4. Try using the app - it should work with local storage
5. Re-enable network - data should sync automatically

## Data Structure:

User documents are stored in the `users` collection with the following structure:

```javascript
{
  id: "user-firebase-uid",
  name: "User Name",
  email: "user@example.com",
  company: "Company Name",
  location: "City, Country",
  bio: "User bio text",
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```
