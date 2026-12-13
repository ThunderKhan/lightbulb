"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import content from "@/data/championeffect/content.json";
import { ChampionMark } from "../Brand";
import styles from "../Champion.module.css";
const data = content.coachLanding.chat;
const channels = ["sales", "support", "product"] as const;
type Channel = (typeof channels)[number];
const avatar = { sales: 8, support: 1, product: 3 };
function PlatformIcon({ teams }: { teams: boolean }) {
  return (
    <img
      src={`/sites/championeffect/inline-${teams ? 1 : 2}.svg`}
      alt=""
      width={17}
      height={17}
    />
  );
}
function Message({
  channel,
  coach = false,
  typing = false,
}: {
  channel: Channel;
  coach?: boolean;
  typing?: boolean;
}) {
  const conversation = data.conversations[channel];
  return (
    <div className={styles.msg} data-in="">
      <span className={`${styles.av} ${coach ? styles.coachAv : ""}`}>
        {coach ? (
          <ChampionMark />
        ) : (
          <img
            src={`/sites/championeffect/person-${avatar[channel]}.webp`}
            width={88}
            height={88}
            alt=""
          />
        )}
      </span>
      <div className={styles.bd}>
        <div className={styles.nm}>
          {coach ? "ChampionEffect" : conversation.asker}
          <time>{conversation.time}</time>
        </div>
        {typing ? (
          <span className={styles.typing} aria-label="Coach is typing">
            <i />
            <i />
            <i />
          </span>
        ) : coach ? (
          <>
            <p className={styles.tx}>
              {conversation.answer.replace("{company}", "Northwind")}
            </p>
            <ul className={styles.checks}>
              {Object.values(conversation.steps).map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
            {"offer" in conversation ? (
              <p className={styles.offer}>{conversation.offer}</p>
            ) : null}
            <div className={styles.actions}>
              {"credit" in conversation ? (
                <span className={styles.credit}>
                  <img
                    src="/sites/championeffect/person-2.webp"
                    width={24}
                    height={24}
                    alt=""
                  />
                  {conversation.credit}
                </span>
              ) : null}
              <span className={styles.callb}>{data.callCoach}</span>
            </div>
          </>
        ) : (
          <p className={styles.tx}>
            <span className={styles.at}>{data.mention}</span>{" "}
            {conversation.question}
          </p>
        )}
      </div>
    </div>
  );
}
export function HeroChat() {
  const [skin, setSkin] = useState<"slack" | "teams">("slack");
  const [channel, setChannel] = useState<Channel>("sales");
  const [stage, setStage] = useState(0);
  const [fading, setFading] = useState(false);
  const manual = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const reduced = useReducedMotion();
  useEffect(() => {
    const later = (ms: number, fn: () => void) =>
      timers.current.push(setTimeout(fn, ms));
    if (reduced) {
      later(0, () => setStage(3));
      return () => timers.current.forEach(clearTimeout);
    }
    later(0, () => {
      setStage(0);
      setFading(false);
    });
    later(200, () => setStage(1));
    later(700, () => setStage(2));
    later(1600, () => setStage(3));
    if (!manual.current) {
      later(10600, () => setFading(true));
      later(11000, () =>
        setChannel(
          (previous) =>
            channels[(channels.indexOf(previous) + 1) % channels.length],
        ),
      );
    }
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [channel, reduced]);
  function choose(next: Channel) {
    manual.current = true;
    if (next === channel) {
      timers.current.forEach(clearTimeout);
      setStage(3);
      setFading(false);
    } else setChannel(next);
  }
  return (
    <div className={styles.frame}>
      <div
        className={styles.win}
        data-skin={skin}
        role="group"
        aria-label={data.label}
      >
        <aside className={styles.side}>
          <div className={styles.ws}>
            {skin === "slack" ? data.workspace : data.chatList}
          </div>
          {skin === "slack" ? (
            <div className={styles.grp}>{data.channels}</div>
          ) : null}
          {channels.map((key) => (
            <button
              type="button"
              key={key}
              className={styles.ch}
              data-on={key === channel ? "" : undefined}
              aria-pressed={key === channel}
              onClick={() => choose(key)}
            >
              {skin === "slack" ? (
                <>
                  <b>#</b>
                  {key}
                </>
              ) : (
                <>
                  <span className={styles.ini}>
                    {data.conversations[key].name[0]}
                  </span>
                  <span>
                    {data.conversations[key].name}
                    <small>{data.conversations[key].preview}</small>
                  </span>
                </>
              )}
            </button>
          ))}
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={styles.sk} aria-hidden="true">
              <i />
              <i />
            </div>
          ))}
        </aside>
        <div className={styles.main}>
          <div className={styles.head}>
            <span className={styles.title}>
              {skin === "slack"
                ? "# " + channel
                : data.conversations[channel].name}
            </span>
            <div
              className={styles.sw}
              role="radiogroup"
              aria-label={data.pickerLabel}
            >
              {(["teams", "slack"] as const).map((platform) => (
                <button
                  key={platform}
                  type="button"
                  role="radio"
                  aria-checked={skin === platform}
                  data-on={skin === platform ? "" : undefined}
                  onClick={() => setSkin(platform)}
                  onKeyDown={(event) => {
                    if (
                      event.key === "ArrowLeft" ||
                      event.key === "ArrowRight"
                    ) {
                      event.preventDefault();
                      setSkin(platform === "slack" ? "teams" : "slack");
                      const sibling =
                        event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(
                          `button[aria-checked="false"]`,
                        );
                      sibling?.focus();
                    }
                  }}
                >
                  <PlatformIcon teams={platform === "teams"} />
                  <span className={styles.swLong}>
                    {platform === "teams" ? data.withTeams : data.onSlack}
                  </span>
                  <span className={styles.swShort}>
                    {platform === "teams" ? data.teams : data.slack}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className={`${styles.feed} ${fading ? styles.fading : ""}`}>
            {channels.map((key) => (
              <div
                key={key}
                className={styles.convo}
                data-on={key === channel ? "" : undefined}
                aria-hidden={key !== channel}
              >
                <div className={styles.sizer} aria-hidden="true">
                  <Message channel={key} />
                  <Message channel={key} coach />
                </div>
                {key === channel ? (
                  <div className={styles.live} data-stage={stage}>
                    {stage >= 1 ? <Message channel={key} /> : null}
                    {stage >= 2 ? (
                      <Message
                        key={stage}
                        channel={key}
                        coach
                        typing={stage === 2}
                      />
                    ) : null}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <div className={styles.msgbox} aria-hidden="true">
            <span>
              {skin === "slack" ? "Message #" + channel : data.messageTeams}
            </span>
            <i>＋</i>
            <i>Aa</i>
            <b>➤</b>
          </div>
        </div>
      </div>
    </div>
  );
}
