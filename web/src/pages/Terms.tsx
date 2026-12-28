import Page from '../components/Page';
import { email } from '../lib/links';
import { paint } from '../lib/plates';

export default function Terms() {
  return (
    <Page className="bg-purple" plate={paint.Red} title="Terms of Service" note="Last updated: 28th December, 2026">
      <div className="prose">
        <section>
          <h2>Welcome to GymBaazi</h2>
          <p>
            By downloading and using GymBaazi, you agree to these terms. Please read them carefully.
          </p>
        </section>

        <section>
          <h2>1. Personal Use</h2>
          <p>
            GymBaazi is intended for personal fitness tracking. You may use the app to log workouts,
            track progress, and manage your exercise routines for your own benefit.
          </p>
        </section>

        <section>
          <h2>2. Your Data, Your Responsibility</h2>
          <p>
            All your workout data is stored locally on your device. We do not maintain backups of your
            information. You are responsible for using the app's export feature if you wish to back up
            your data. Uninstalling the app will permanently delete all stored data.
          </p>
        </section>

        <section>
          <h2>3. No Medical Advice</h2>
          <p>
            GymBaazi is a workout logging tool, not a medical or fitness advisory service.
            Always consult a healthcare professional before starting any new exercise program.
            We are not liable for any injuries or health issues arising from your workouts.
          </p>
        </section>

        <section>
          <h2>4. Exercise Content</h2>
          <p>
            The exercise library, including names, muscles, common mistakes, and 3D demonstrations, is part of the
            app. While we strive for accuracy, we cannot guarantee that all information
            is error-free. Use proper form and judgment when performing any exercise.
          </p>
        </section>

        <section>
          <h2>5. No Account Required</h2>
          <p>
            GymBaazi does not require account creation or login. There are no passwords or authentication systems.
            The app works offline. Only the optional streak list needs a connection.
          </p>
        </section>

        <section>
          <h2>6. The Streak List</h2>
          <p>
            Joining the streak list in Friends is optional, and the name you pick is shown to everyone using the app.
            Do not use a name that is hateful, sexual, threatening, or someone else's, or that advertises something.
            We do not tolerate abuse: we take such names down and may remove the person who used them. You can report
            or block anyone from the menu next to their name.
          </p>
        </section>

        <section>
          <h2>7. Updates and Changes</h2>
          <p>
            We may update these terms from time to time. Continued use of the app after changes
            constitutes acceptance of the new terms. We recommend checking this page periodically.
          </p>
        </section>

        <section>
          <h2>8. Limitation of Liability</h2>
          <p>
            GymBaazi is provided "as is" without warranties of any kind. We are not liable for any
            data loss, device issues, or other damages arising from the use of this app.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Questions about these terms? Reach out at{' '}
            <a href={`mailto:${email}`}>{email}</a>
          </p>
        </section>
      </div>
    </Page>
  );
}
