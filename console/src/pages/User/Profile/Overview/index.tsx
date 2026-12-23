import { UserIcon } from "pulsoicon-react";
import { Box, Section, Avatar, Button, Card, Flex, Grid, Text } from "@radix-ui/themes";
import { useCurrentProfile } from "nfx-ui/hooks";
import { useTranslation } from "react-i18next";

import { PageHeader } from "@/components";
import { routerEventEmitter } from "@/events/router";
import { PageFrame } from "@/layouts";
import { ROUTES } from "@/navigations";
import { buildImageUrl, resolveAccountDisplayName, resolveAccountInitial, safeArray, safeNullable, safeStringable } from "@/utils";

import styles from "./s.module.css";

function Info({ label, value }: { label: string; value: string }) {
  const { t } = useTranslation("pages.User.Profile.Overview");
  return (
    <Section py="3" className={styles.infoCell}>
      <Flex direction="column" gap="1">
        <Text size="1" color="gray" weight="medium">
          {label}
        </Text>
        <Text size="2">{value || t("labels.notSpecified")}</Text>
      </Flex>
    </Section>
  );
}

export default function ProfileOverviewPage() {
  const { t } = useTranslation("pages.User.Profile.Overview");
  const { data, profile, kind } = useCurrentProfile();
  const accountId = safeNullable(data?.account.id);
  const name = resolveAccountDisplayName(profile?.displayName, accountId);
  const initial = resolveAccountInitial(profile?.displayName, accountId);
  const avatarImageId = safeNullable(profile?.avatars?.[0]?.imageId);
  const backgrounds = safeArray(profile?.backgrounds)
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder || a.imageId.localeCompare(b.imageId));
  const coverId = backgrounds[0]?.imageId;

  return (
    <PageFrame>
      <PageHeader
        icon={UserIcon}
        title={t("title")}
        description={t("description")}
        actions={
          <Button size="2" onClick={() => routerEventEmitter.navigate({ to: ROUTES.USER_PROFILE_EDIT })}>
            {t("actions.edit")}
          </Button>
        }
      />

      <Flex direction="column" gap="3">
        <Card size="2">
          <Flex direction="column" gap="3">
            {coverId ? (
              <Box className={`${styles.coverSize} ${styles.coverClip} ${styles.coverFill} ${styles.coverRule}`}>
                <img src={buildImageUrl(coverId)} alt="" className={styles.coverImage} />
              </Box>
            ) : null}
            <Section py="2">
              <Flex align="center" gap="3">
                <Flex align="center" gap="3" minWidth="0" flexGrow="1">
                  <Avatar size="4" radius="full" src={avatarImageId ? buildImageUrl(avatarImageId) : undefined} fallback={initial} />
                  <Flex direction="column" gap="1" minWidth="0">
                    <Text size="3" weight="bold">
                      {name}
                    </Text>
                    <Text size="1" color="gray">
                      {kind}
                    </Text>
                  </Flex>
                </Flex>
              </Flex>
            </Section>
            <Grid columns={{ initial: "1", sm: "2", md: "3" }} gap="4">
              <Info label={t("labels.bio")} value={safeStringable(profile?.bio)} />
              <Info label={t("labels.city")} value={safeStringable(profile?.city)} />
              <Info label={t("labels.country")} value={safeStringable(profile?.country)} />
              <Info label={t("labels.website")} value={safeStringable(profile?.website)} />
              <Info label={t("labels.timezone")} value={safeStringable(profile?.timezone)} />
              <Info label={t("labels.emails")} value={String(data?.emails?.length ?? 0)} />
            </Grid>
          </Flex>
        </Card>

        <Card size="2">
          <Flex direction="column" gap="3">
            <Box>
              <Text size="2" weight="bold">
                {t("labels.backgroundGallery")}
              </Text>
              {!backgrounds.length ? (
                <Section mt="1">
                  <Text size="1" color="gray">
                    {t("labels.noBackgrounds")}
                  </Text>
                </Section>
              ) : null}
            </Box>
            {backgrounds.length ? (
              <Grid columns="repeat(auto-fill, minmax(160px, 1fr))" gap="3">
                {backgrounds.map((bg) => (
                  <Box key={bg.imageId} className={`${styles.gallerySize} ${styles.galleryRadius} ${styles.galleryClip} ${styles.galleryEdge} ${styles.galleryFill}`}>
                    <img src={buildImageUrl(bg.imageId)} alt="" className={styles.galleryImage} loading="lazy" draggable={false} />
                  </Box>
                ))}
              </Grid>
            ) : null}
          </Flex>
        </Card>
      </Flex>
    </PageFrame>
  );
}
