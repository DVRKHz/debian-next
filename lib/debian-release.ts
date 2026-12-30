export type StableRelease = {
  version: string;
  codename: string;
};

const fallbackRelease: StableRelease = {
  version: "13.8",
  codename: "Trixie",
};

export async function getStableRelease(): Promise<StableRelease> {
  try {
    const response = await fetch(
      "https://deb.debian.org/debian/dists/stable/InRelease",
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(10_000),
      },
    );

    if (!response.ok) {
      throw new Error(`Release metadata request failed with status ${response.status}.`);
    }

    const metadata = await response.text();
    const version = metadata.match(/^Version:\s*(\d+\.\d+)\s*$/m)?.[1];
    const codename = metadata.match(/^Codename:\s*([a-z]+)\s*$/m)?.[1];

    if (!version || !codename) {
      throw new Error("Debian stable release metadata is incomplete.");
    }

    return {
      version,
      codename: codename[0].toUpperCase() + codename.slice(1),
    };
  } catch (error) {
    console.error("Unable to resolve the current stable Debian release.", error);
    return fallbackRelease;
  }
}
