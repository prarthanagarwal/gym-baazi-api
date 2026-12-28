import React from 'react';

const Privacy: React.FC = () => {
    return (
        <div className="min-h-screen pt-32 pb-20 px-6 max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-base text-light-text/60 dark:text-dark-text/60 mb-8">Last updated: 28th December, 2026</p>

            <div className="space-y-8 text-light-text/80 dark:text-dark-text/80">
                <section>
                    <h2 className="text-xl font-semibold mb-3 text-light-text dark:text-dark-text">Your Privacy Matters</h2>
                    <p className="leading-relaxed">
                        GymBaazi is designed with privacy at its core. We believe your workout data belongs to you and only you.
                        Your workouts are stored on your device, and the app works without a connection.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3 text-light-text dark:text-dark-text">What Leaves Your Phone</h2>
                    <p className="leading-relaxed">
                        Your workout logs, personal records, routines, and settings are never uploaded. The streak list in
                        Friends is optional. If you join it, the app publishes the name you pick for it, your current streak, and
                        the time it was last updated, under a random ID, to a public database hosted by Apple iCloud. Anyone using
                        the app can see them. If you are signed in to Game Center, your streak is also submitted there. We never
                        publish the name in your profile. Leaving the list, or clearing everything in the app, deletes your entry.
                    </p>
                    <p className="mt-3 leading-relaxed">
                        Before version 2.0 the app published this without asking. Version 2.0 deletes that entry the first time it
                        opens, and publishes nothing until you join.
                    </p>
                    <p className="mt-3 leading-relaxed">
                        If you report a name on the list, your mail app sends us that name, its random ID, and your email address.
                        We use them only to deal with the report.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3 text-light-text dark:text-dark-text">Data We Store Locally</h2>
                    <ul className="list-disc list-inside space-y-2 leading-relaxed">
                        <li><strong>Profile:</strong> Name, age, height, and weight (for personalization)</li>
                        <li><strong>Workout Logs:</strong> Your exercise history, sets, reps, and weights</li>
                        <li><strong>Custom Routines:</strong> Any workout plans you create or modify</li>
                        <li><strong>Preferences:</strong> App settings like theme and notifications</li>
                    </ul>
                    <p className="mt-3 leading-relaxed">
                        All of this stays on your device.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3 text-light-text dark:text-dark-text">Exercise Library</h2>
                    <p className="leading-relaxed">
                        The app fetches exercise data (names, descriptions, and GIFs) from our own hosted servers to provide you
                        with a comprehensive library. Searching it happens on your device. Like any web request, these downloads
                        reach our hosting providers, Vercel and Cloudflare, with your IP address.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3 text-light-text dark:text-dark-text">Data Backup</h2>
                    <p className="leading-relaxed">
                        GymBaazi offers JSON export and import functionality. When you export your data, you receive a
                        complete backup that you control. We do not have access to these backups—they're saved wherever
                        you choose (iCloud Drive, Files, etc.).
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3 text-light-text dark:text-dark-text">No Analytics or Tracking</h2>
                    <p className="leading-relaxed">
                        We do not use any analytics SDKs, crash reporters, or tracking tools within the app.
                        Your usage patterns and behaviors are completely private.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-3 text-light-text dark:text-dark-text">Contact</h2>
                    <p className="leading-relaxed">
                        If you have any questions about our privacy practices, please contact us at{' '}
                        <a href="mailto:hey.prarthan@gmail.com" className="text-accent hover:underline">
                            hey.prarthan@gmail.com
                        </a>
                    </p>
                </section>
            </div>
        </div>
    );
};

export default Privacy;
