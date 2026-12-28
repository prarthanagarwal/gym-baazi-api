import Page from '../components/Page';
import { email } from '../lib/links';
import { paint } from '../lib/plates';

export default function Privacy() {
  return (
    <Page className="bg-green" plate={paint.Purple} title="Privacy Policy" note="Last updated: 28th December, 2026">
      <div className="prose">
        <section>
          <h2>Your Privacy Matters</h2>
          <p>
            GymBaazi is designed with privacy at its core. We believe your workout data belongs to you and only you.
            Your workouts are stored on your device, and the app works without a connection.
          </p>
        </section>

        <section>
          <h2>What Leaves Your Phone</h2>
          <p>
            Your workout logs, personal records, routines, and settings are never uploaded. The streak list in
            Friends is optional. If you join it, the app publishes the name you pick for it, your current streak, and
            the time it was last updated, under a random ID, to a public database hosted by Apple iCloud. Anyone using
            the app can see them. If you are signed in to Game Center, your streak is also submitted there. We never
            publish the name in your profile. Leaving the list, or clearing everything in the app, deletes your entry.
          </p>
          <p>
            Before version 2.0 the app published this without asking. Version 2.0 deletes that entry the first time it
            opens, and publishes nothing until you join.
          </p>
          <p>
            If you report a name on the list, your mail app sends us that name, its random ID, and your email address.
            We use them only to deal with the report.
          </p>
        </section>

        <section>
          <h2>Data We Store Locally</h2>
          <ul>
            <li><strong>Profile:</strong> Name, age, height, and weight (for personalization)</li>
            <li><strong>Workout Logs:</strong> Your exercise history, sets, reps, and weights</li>
            <li><strong>Custom Routines:</strong> Any workout plans you create or modify</li>
            <li><strong>Preferences:</strong> App settings like theme and notifications</li>
          </ul>
          <p>
            All of this stays on your device.
          </p>
        </section>

        <section>
          <h2>Exercise Library</h2>
          <p>
            From version 2.0 the exercise library is part of the app. Browsing and searching it happens on your
            device, and nothing is downloaded from us.
          </p>
          <p>
            Before version 2.0 the app downloads exercise data (names, descriptions, and GIFs) from our own hosted
            servers. Like any web request, those downloads reach our hosting providers, Vercel and Cloudflare, with
            your IP address.
          </p>
        </section>

        <section>
          <h2>Data Backup</h2>
          <p>
            GymBaazi offers JSON export and import functionality. When you export your data, you receive a
            complete backup that you control. We do not have access to these backups—they're saved wherever
            you choose (iCloud Drive, Files, etc.).
          </p>
        </section>

        <section>
          <h2>No Analytics or Tracking in the App</h2>
          <p>
            We do not use any analytics SDKs, crash reporters, or tracking tools within the app.
            Your usage patterns and behaviors are completely private.
          </p>
        </section>

        <section>
          <h2>Visits to This Website</h2>
          <p>
            This website sets no cookies and runs no analytics of its own. Cloudflare Web Analytics counts visits to
            the API documentation page. It records the page, the link that brought you here, your approximate
            location, and your browser and device type, uses no cookies, and shows us only totals.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            If you have any questions about our privacy practices, please contact us at{' '}
            <a href={`mailto:${email}`}>{email}</a>
          </p>
        </section>
      </div>
    </Page>
  );
}
