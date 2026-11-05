"use client";

import { type FormEvent, useId, useState } from "react";
import { Area, AreaChart, Bar, BarChart, XAxis } from "recharts";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/zero/avatar";
import { Badge } from "@/components/zero/badge";
import { Bubble, BubbleContent } from "@/components/zero/bubble";
import { Button } from "@/components/zero/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/zero/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/zero/chart";
import {
  Command,
  CommandCollection,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/zero/command";
import { Counter } from "@/components/zero/counter";
import {
  ArrowRightIcon,
  CellIcon,
  CheckIcon,
  ChipIcon,
  CrateIcon,
  FlareIcon,
  KeyIcon,
  KitIcon,
  MinusIcon,
  PlusIcon,
  SpinnerIcon,
} from "@/components/zero/icons";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/zero/input-group";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/zero/item";
import { Masonry } from "@/components/zero/masonry";
import {
  Message,
  MessageContent,
  MessageHeader,
} from "@/components/zero/message";
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/zero/message-scroller";
import { Progress, ProgressLabel } from "@/components/zero/progress";
import { Switch } from "@/components/zero/switch";
import { Tabs, TabsList, TabsTab } from "@/components/zero/tabs";
import { ToastProvider, useToast } from "@/components/zero/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/zero/toggle-group";
import {
  Trace,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/zero/trace";

/*
 * The home page's wall of app cards: the same slabs doing the jobs an ordinary product does, a
 * shop, a ledger, a run being tracked, a crew, ratings, a channel, settings, packed into columns
 * the way a feed is. Every card works. All of it is invented for the showcase, in English like
 * every demo; a few cards drop out on a phone so the wall stays a wall and not a scroll.
 */

/* ── A shop ───────────────────────────────────────────────────────────── */

function Shop() {
  const toast = useToast();
  const [size, setSize] = useState(["M"]);
  const [count, setCount] = useState(1);
  return (
    <Card>
      <div
        className="pattern relative grid aspect-[16/10] place-items-center overflow-hidden border-zero-ink border-b-(length:--zero-stroke)"
        style={{
          background:
            "radial-gradient(ellipse at 70% 80%, color-mix(in srgb, var(--color-zero-rarity-legendary) 38%, transparent), transparent 60%), var(--color-zero-void)",
        }}
      >
        <CrateIcon className="size-28 rotate-(--zero-tilt) text-zero-rarity-legendary" />
        <Badge variant="danger" className="absolute top-3 left-3">
          −20%
        </Badge>
        <Badge rarity="legendary" className="absolute top-3 right-3">
          Legendary
        </Badge>
      </div>
      <CardHeader>
        <CardTitle>Night shell</CardTitle>
        <CardDescription>
          Reflective, rain-proof, two crate straps
        </CardDescription>
        <CardAction className="grid justify-items-end">
          <span className="font-black font-zero text-zero-lg italic tabular-nums">
            96 cr
          </span>
          <s className="font-medium text-zero-text-3 text-zero-sm tabular-nums">
            120 cr
          </s>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-between gap-3">
        <ToggleGroup
          value={size}
          onValueChange={(next) => next.length && setSize(next)}
          size="sm"
          variant="secondary"
          aria-label="Size"
        >
          {["S", "M", "L", "XL"].map((option) => (
            <ToggleGroupItem key={option} value={option}>
              {option}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <div className="flex items-center gap-1">
          <Button
            size="sm"
            variant="ghost"
            cut="both"
            aria-label="One fewer"
            disabled={count === 1}
            onClick={() => setCount((c) => c - 1)}
          >
            <MinusIcon />
          </Button>
          <span
            aria-live="polite"
            className="w-6 text-center font-black font-zero italic tabular-nums"
          >
            {count}
          </span>
          <Button
            size="sm"
            variant="ghost"
            cut="both"
            aria-label="One more"
            disabled={count === 9}
            onClick={() => setCount((c) => c + 1)}
          >
            <PlusIcon />
          </Button>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          onClick={() =>
            toast.add({
              type: "success",
              title: "In the cart",
              description: `${count} × Night shell, size ${size[0]}.`,
            })
          }
        >
          Add to cart · {96 * count} cr
        </Button>
      </CardFooter>
    </Card>
  );
}

/* ── Earnings ─────────────────────────────────────────────────────────── */

const days = [
  { day: "Mon", cr: 5200 },
  { day: "Tue", cr: 4100 },
  { day: "Wed", cr: 6900 },
  { day: "Thu", cr: 5600 },
  { day: "Fri", cr: 9800 },
  { day: "Sat", cr: 8300 },
  { day: "Sun", cr: 8310 },
];

const earningsConfig = {
  cr: { label: "Credits", color: "var(--zero-chart-1)" },
} satisfies ChartConfig;

const districts = [
  { name: "Harbor", cr: "21,690", share: 45 },
  { name: "Rail yards", cr: "9,640", share: 20 },
  { name: "Old market", cr: "7,230", share: 15 },
];

function Earnings() {
  const fill = useId().replace(/:/g, "");
  return (
    <Card>
      <CardHeader>
        <CardDescription>Earnings this week</CardDescription>
        <CardTitle className="flex items-baseline gap-2">
          <Counter value={48210} className="text-zero-2xl" />
          <span className="text-zero-accent text-zero-md">cr</span>
        </CardTitle>
        <CardAction>
          <Badge>+12.4%</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="grid gap-5">
        <ul className="grid gap-2 font-medium text-zero-sm">
          {districts.map((district) => (
            <li
              key={district.name}
              className="grid grid-cols-[1fr_auto_3rem] items-center gap-3"
            >
              <span className="text-zero-text-2">{district.name}</span>
              <span className="font-bold tabular-nums">{district.cr}</span>
              <span className="text-end text-zero-text-3 tabular-nums">
                {district.share}%
              </span>
            </li>
          ))}
        </ul>
        <ChartContainer config={earningsConfig} className="aspect-[2/1] w-full">
          <AreaChart
            data={days}
            margin={{ left: 0, right: 0 }}
            accessibilityLayer
          >
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <defs>
              <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-cr)"
                  stopOpacity={0.6}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-cr)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="cr"
              type="natural"
              fill={`url(#${fill})`}
              stroke="var(--color-cr)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="grid grid-cols-2 gap-4">
        <span className="grid">
          <span className="font-medium text-zero-text-3 text-zero-xs">
            Runs
          </span>
          <span className="font-black font-zero text-zero-lg italic tabular-nums">
            1,208
          </span>
        </span>
        <span className="grid">
          <span className="font-medium text-zero-text-3 text-zero-xs">
            Average run
          </span>
          <span className="font-black font-zero text-zero-lg italic tabular-nums">
            39.9 cr
          </span>
        </span>
      </CardFooter>
    </Card>
  );
}

/* ── A ledger ─────────────────────────────────────────────────────────── */

const entries = [
  {
    what: "Payout · Dispatch",
    note: "Income · Nov 1",
    cr: 4150,
    icon: ChipIcon,
  },
  { what: "Rush bonus", note: "Income · Nov 3", cr: 860, icon: FlareIcon },
  { what: "Bike repair", note: "Upkeep · Nov 2", cr: -120, icon: KitIcon },
  { what: "Night market", note: "Food · Nov 4", cr: -74, icon: CrateIcon },
  { what: "Canal toll", note: "Transport · Nov 5", cr: -18, icon: KeyIcon },
  { what: "Battery cells", note: "Upkeep · Nov 5", cr: -200, icon: CellIcon },
];

function Ledger() {
  const [show, setShow] = useState("all");
  const shown = entries.filter(
    (entry) =>
      show === "all" || (show === "income" ? entry.cr > 0 : entry.cr < 0),
  );
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ledger</CardTitle>
        <CardDescription>This week, newest last</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        <Tabs
          value={show}
          onValueChange={(next) => setShow(next as string)}
          size="sm"
        >
          <TabsList aria-label="Show">
            <TabsTab value="all">All</TabsTab>
            <TabsTab value="income">Income</TabsTab>
            <TabsTab value="spending">Spending</TabsTab>
          </TabsList>
        </Tabs>
        <ul className="grid">
          {shown.map((entry) => (
            <li key={entry.what}>
              <Item size="sm" className="px-0">
                <ItemMedia variant="icon">
                  <entry.icon />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{entry.what}</ItemTitle>
                  <ItemDescription>{entry.note}</ItemDescription>
                </ItemContent>
                <ItemActions
                  className={`font-black font-zero italic tabular-nums ${entry.cr > 0 ? "text-zero-accent" : ""}`}
                >
                  {entry.cr > 0 ? "+" : "−"}
                  {Math.abs(entry.cr).toLocaleString("en")} cr
                </ItemActions>
              </Item>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

/* ── A command palette ────────────────────────────────────────────────── */

type Action = { value: string; label: string; keys?: string; note: string };

const actions: { value: string; items: Action[] }[] = [
  {
    value: "Jobs",
    items: [
      {
        value: "take",
        label: "Take the next rush job",
        keys: "⌘T",
        note: "Sealed crate, rail yards → north gate.",
      },
      {
        value: "hand-in",
        label: "Hand in the cold box",
        note: "Signed for at the old market.",
      },
      {
        value: "reroute",
        label: "Reroute past Tower 9",
        note: "Six minutes longer, much quieter.",
      },
    ],
  },
  {
    value: "Crew",
    items: [
      {
        value: "invite",
        label: "Invite a courier",
        keys: "⌘I",
        note: "The invite is on its way.",
      },
      {
        value: "mute",
        label: "Mute the east district",
        note: "Muted for an hour.",
      },
    ],
  },
];

function Palette() {
  const toast = useToast();
  return (
    <Command items={actions}>
      <CommandInput placeholder="Search or jump to" aria-label="Command" />
      <CommandList>
        {(group: (typeof actions)[number]) => (
          <CommandGroup key={group.value} items={group.items}>
            <CommandGroupLabel>{group.value}</CommandGroupLabel>
            <CommandCollection>
              {(item: Action) => (
                <CommandItem
                  key={item.value}
                  value={item}
                  onClick={() =>
                    toast.add({
                      type: "success",
                      title: item.label,
                      description: item.note,
                    })
                  }
                >
                  {item.label}
                  {item.keys ? (
                    <CommandShortcut>{item.keys}</CommandShortcut>
                  ) : null}
                </CommandItem>
              )}
            </CommandCollection>
          </CommandGroup>
        )}
      </CommandList>
      <CommandEmpty>Nothing matches.</CommandEmpty>
    </Command>
  );
}

/* ── A run being tracked ──────────────────────────────────────────────── */

const legs = [
  { title: "Job taken", at: "Nov 5, 21:02" },
  { title: "Crates loaded", at: "21:09" },
  { title: "Through the rail yards", at: "21:26" },
  { title: "Past Tower 9", at: "now", running: true },
  { title: "Signed for at the north gate", pending: true },
];

function Run() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Run #10482</CardTitle>
        <CardDescription>2 crates · 148 cr</CardDescription>
        <CardAction>
          <Badge variant="secondary">In transit</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="grid gap-5">
        <Progress value={72} segments={5}>
          <ProgressLabel>18 min to the gate</ProgressLabel>
        </Progress>
        <Trace>
          {legs.map((leg) => (
            <TraceLine
              key={leg.title}
              status={
                leg.running ? "running" : leg.pending ? "pending" : undefined
              }
            >
              <TraceIcon>
                {leg.running ? (
                  <SpinnerIcon className="animate-spin [animation-duration:calc(var(--zero-dur-loop)/2)] motion-reduce:animate-none" />
                ) : (
                  <CheckIcon />
                )}
              </TraceIcon>
              <TraceTitle>{leg.title}</TraceTitle>
              {leg.at ? <TraceDescription>{leg.at}</TraceDescription> : null}
            </TraceLine>
          ))}
        </Trace>
      </CardContent>
    </Card>
  );
}

/* ── A crew ───────────────────────────────────────────────────────────── */

const crew = [
  {
    name: "Mara K.",
    handle: "mara@nightshift",
    role: "Owner",
    image: "/samples/portrait-a.svg",
    online: true,
  },
  {
    name: "Rui V.",
    handle: "rui@nightshift",
    role: "Dispatcher",
    image: "/samples/portrait-b.svg",
    online: true,
  },
  { name: "Juniper", handle: "juniper@nightshift", role: "Courier" },
  { name: "Rook", handle: "rook@nightshift", role: "Courier" },
];

function Crew() {
  const toast = useToast();
  return (
    <Card>
      <CardHeader>
        <CardTitle>Crew</CardTitle>
        <CardDescription>4 of 5 seats</CardDescription>
        <CardAction>
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              toast.add({ title: "Invite sent", description: "One seat left." })
            }
          >
            <PlusIcon />
            Invite
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ul className="grid">
          {crew.map((member) => (
            <li key={member.name}>
              <Item size="sm" className="px-0">
                <Avatar>
                  {member.image ? (
                    <AvatarImage src={member.image} alt="" />
                  ) : null}
                  <AvatarFallback>
                    {member.name.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                  {member.online ? <AvatarBadge /> : null}
                </Avatar>
                <ItemContent>
                  <ItemTitle>{member.name}</ItemTitle>
                  <ItemDescription>{member.handle}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Badge
                    variant={member.role === "Owner" ? "default" : "outline"}
                  >
                    {member.role}
                  </Badge>
                </ItemActions>
              </Item>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

/* ── Ratings ──────────────────────────────────────────────────────────── */

const spread = [
  { stars: 5, share: 78 },
  { stars: 4, share: 14 },
  { stars: 3, share: 5 },
  { stars: 2, share: 2 },
  { stars: 1, share: 1 },
];

function Ratings() {
  return (
    <Card>
      <CardContent className="grid gap-5 pt-5">
        <div className="flex items-center gap-4">
          <span className="font-black font-zero text-[2.75rem] italic leading-none tabular-nums">
            4.8
          </span>
          <span className="grid gap-1.5">
            {/* five slanted bars for stars, the last one four-fifths full */}
            <span role="img" aria-label="4.8 out of 5" className="flex gap-1">
              {[1, 1, 1, 1, 0.8].map((full, index) => (
                <span
                  // biome-ignore lint/suspicious/noArrayIndexKey: five fixed bars
                  key={index}
                  className="h-3.5 w-6 -skew-x-(--zero-slant) bg-zero-raised"
                  style={{
                    backgroundImage: `linear-gradient(to right, var(--color-zero-accent) ${full * 100}%, transparent ${full * 100}%)`,
                  }}
                />
              ))}
            </span>
            <span className="font-medium text-zero-text-3 text-zero-xs">
              1,284 ratings from clients
            </span>
          </span>
        </div>
        <ul className="grid gap-2">
          {spread.map((row) => (
            <li
              key={row.stars}
              className="grid grid-cols-[0.75rem_1fr_2.5rem] items-center gap-3 font-bold font-zero text-zero-xs italic tabular-nums"
            >
              <span>{row.stars}</span>
              <Progress value={row.share} aria-label={`${row.stars} stars`} />
              <span className="text-end text-zero-text-3">{row.share}%</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

/* ── A channel ────────────────────────────────────────────────────────── */

type Turn = { who: "Mara" | "You"; text: string; time: string };

const opening: Turn[] = [
  { who: "Mara", text: "Gate 4 is shut tonight.", time: "21:04" },
  { who: "You", text: "Take the canal then.", time: "21:05" },
  { who: "Mara", text: "On it. Eighteen minutes.", time: "21:05" },
];

function Channel() {
  const [turns, setTurns] = useState(opening);
  const [draft, setDraft] = useState("");
  const send = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const minute = 6 + turns.length - opening.length;
    setTurns([
      ...turns,
      { who: "You", text, time: `21:${String(minute).padStart(2, "0")}` },
    ]);
    setDraft("");
  };
  return (
    <Card>
      <CardHeader>
        <CardTitle>East district</CardTitle>
        <CardDescription>Channel · 3 on shift</CardDescription>
        <CardAction>
          <Badge>Live</Badge>
        </CardAction>
      </CardHeader>
      <div className="h-64 bg-zero-void">
        <MessageScrollerProvider>
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent className="gap-4 p-4">
                {turns.map((turn, index) => (
                  <MessageScrollerItem
                    // biome-ignore lint/suspicious/noArrayIndexKey: turns only ever append
                    key={index}
                    scrollAnchor={index === turns.length - 1}
                  >
                    <Message align={turn.who === "You" ? "end" : "start"}>
                      <MessageContent>
                        <MessageHeader>
                          <strong>{turn.who}</strong> {turn.time}
                        </MessageHeader>
                        <Bubble
                          variant={turn.who === "You" ? "default" : "secondary"}
                        >
                          <BubbleContent>{turn.text}</BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
          </MessageScroller>
        </MessageScrollerProvider>
      </div>
      <CardContent className="py-3">
        <form onSubmit={send}>
          <InputGroup size="sm">
            <InputGroupInput
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Say something to the district"
              aria-label="Message"
            />
            <InputGroupAddon align="end">
              <InputGroupButton type="submit" aria-label="Send">
                <ArrowRightIcon />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </form>
      </CardContent>
    </Card>
  );
}

/* ── The week, in bars ────────────────────────────────────────────────── */

const week = [
  { day: "Mon", jobs: 13 },
  { day: "Tue", jobs: 9 },
  { day: "Wed", jobs: 14 },
  { day: "Thu", jobs: 11 },
  { day: "Fri", jobs: 19 },
  { day: "Sat", jobs: 7 },
  { day: "Sun", jobs: 4 },
];

const weekConfig = {
  jobs: { label: "Jobs", color: "var(--zero-chart-1)" },
} satisfies ChartConfig;

function Week() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>This week</CardTitle>
        <CardDescription>Jobs handed in, east district</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={weekConfig} className="aspect-[2/1] w-full">
          <BarChart data={week} accessibilityLayer>
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} cursor />
            <Bar dataKey="jobs" fill="var(--color-jobs)" />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

/* ── Notifications ────────────────────────────────────────────────────── */

const alerts = [
  {
    id: "rush",
    label: "Rush jobs nearby",
    note: "Within a kilometre",
    on: true,
  },
  {
    id: "crew",
    label: "Crew messages",
    note: "Mentions and replies",
    on: true,
  },
  {
    id: "summary",
    label: "Weekly summary",
    note: "Sundays at 20:00",
    on: false,
  },
];

function Notifications() {
  const id = useId();
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>On this device</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-4">
          {alerts.map((alert) => (
            <li
              key={alert.id}
              className="flex items-center justify-between gap-4"
            >
              <span className="grid">
                <span
                  id={`${id}-${alert.id}`}
                  className="font-bold font-zero text-zero-sm italic"
                >
                  {alert.label}
                </span>
                <span className="font-medium text-zero-text-3 text-zero-xs">
                  {alert.note}
                </span>
              </span>
              <Switch
                defaultChecked={alert.on}
                aria-labelledby={`${id}-${alert.id}`}
              />
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function AppWall() {
  return (
    <ToastProvider>
      <Masonry columnWidth="18rem">
        <Shop />
        <Palette />
        <div className="max-sm:hidden">
          <Week />
        </div>
        <Earnings />
        <div className="max-sm:hidden">
          <Crew />
        </div>
        <Run />
        <Ledger />
        <div className="max-sm:hidden">
          <Notifications />
        </div>
        <Ratings />
        <div className="max-sm:hidden">
          <Channel />
        </div>
      </Masonry>
    </ToastProvider>
  );
}
