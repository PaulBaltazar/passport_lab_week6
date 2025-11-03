import { Strategy as GitHubStrategy } from 'passport-github2';
import { PassportStrategy } from '../../interfaces/index';

const githubStrategy: GitHubStrategy = new GitHubStrategy(
  {
    clientID: "",
    clientSecret: "",
    callbackURL: "",
    passReqToCallback: true,
  },

  /* FIX ME 😭 */
  async (req: any, accessToken: any, refreshToken: any, profile: any, done: any) => {
    try {
      const githubId = String(profile?.id);
      const email =
        (Array.isArray(profile?.emails) && profile.emails[0]?.value) ||
        `${githubId}@github.local`;
      const name = profile?.displayName || profile?.username || "GitHub User";
      const avatarUrl =
        (Array.isArray(profile?.photos) && profile.photos[0]?.value) || undefined;

      const user = {
        id: githubId,
        email,
        name,
        role: "user",
        githubId,
        avatarUrl,
      };

      return done(null, user);
    } catch (err) {
      req?.flash?.("error", "GitHub login failed. Please try again.");
      return done(err);
    }
  }
);

const passportGitHubStrategy: PassportStrategy = {
  name: 'github',
  strategy: githubStrategy,
};

export default passportGitHubStrategy;
