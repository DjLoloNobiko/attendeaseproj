import admin from "firebase-admin";
import fs from "fs";

// Read your service account JSON manually
const serviceAccount = JSON.parse(
  fs.readFileSync("./attendease-3a0af-firebase-adminsdk-fbsvc-0233c6d9a2.json", "utf8")
);

// Initialize the Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

// CHANGE THIS to the email of the user you want to make admin
const userEmail = "dummyaccount@gmail.com";

async function setAdminRole() {
  try {
    const user = await admin.auth().getUserByEmail(userEmail);
    await admin.auth().setCustomUserClaims(user.uid, { admin: true });
    console.log(`✅ Admin privileges granted to ${userEmail}`);
  } catch (error) {
    console.error("❌ Error setting admin privileges:", error);
  }
}

setAdminRole();
