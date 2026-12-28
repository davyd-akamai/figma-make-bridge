import { useState, type ReactNode } from "react";
import GlobalHeader from "../components/GlobalHeader";
import GlobalFooter from "../components/GlobalFooter";
import SideNavigation from "../components/SideNavigation";
import Button, { type ButtonVariant } from "../components/Button";
import Checkbox from "../components/Checkbox";
import RadioButton from "../components/RadioButton";
import Switch from "../components/Switch";
import Container from "../components/Container";
import ContentPanel from "../components/ContentPanel";
import Pagination from "../components/Pagination";
import TextField from "../components/TextField";
import TextArea from "../components/TextArea";
import NumericSpinner from "../components/NumericSpinner";
import ProgressBar, { type ProgressBarState } from "../components/ProgressBar";
import Tag from "../components/Tag";
import TagInput, { type TagInputTag } from "../components/TagInput";
import Select, { type SelectOption } from "../components/Select";
import TimePicker from "../components/TimePicker";
import ZeroErrorState, { ZERO_ERROR_STATE_ILLUSTRATIONS, type ZeroErrorStateIllustrationName } from "../components/ZeroErrorState";
import DatePicker from "../components/DatePicker";
import Calendar, { DEFAULT_CALENDAR_PRESETS, type CalendarPreset, type CalendarValue } from "../components/Calendar";
import Search from "../components/Search";
import Breadcrumbs, { type BreadcrumbsItem } from "../components/Breadcrumbs";
import Badge, { type BadgeType, type BadgeColor } from "../components/Badge";
import SystemBadge from "../components/SystemBadge";
import TabsHorizontal, { type TabsHorizontalTab } from "../components/TabsHorizontal";
import Drawer, { type DrawerSize } from "../components/Drawer";
import Modal from "../components/Modal";
import NotificationBanner, { type NotificationBannerType } from "../components/NotificationBanner";
import Toast, { type ToastType } from "../components/Toast";
import Tooltip, { type TooltipPlacement } from "../components/Tooltip";
import Table, { type TableColumn, type TableRowData, type TableSortDirection } from "../components/Table";
import DefaultCmPageTemplate from "../templates/DefaultCmPageTemplate";
import {
  ArrowLeftIcon,
  BellIcon,
  BucketIcon,
  CalendarIcon,
  CaretFilledIcon,
  CaretIcon,
  CheckIcon,
  CheckmarkIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  ClockIcon,
  Close12Icon,
  CloseIcon,
  CommunityIcon,
  ComputeIcon,
  DeleteIcon,
  DotIcon,
  DownloadIcon,
  EditIcon,
  FailureFilledIcon,
  FailureOutlineIcon,
  HelpCircleIcon,
  InfoFilledIcon,
  InfoOutlineIcon,
  InfoIcon,
  LockIcon,
  MenuIcon,
  MinusIcon,
  MonitorIcon,
  MoreIcon,
  NetworkIcon,
  PinIcon,
  PlusIcon,
  ResizeIcon,
  SearchIcon,
  ServerIcon,
  PopoverArrowIcon,
  SortIcon,
  StatusAlertIcon,
  SuccessFilledIcon,
  SuccessOutlineIcon,
  TooltipArrowIcon,
  UserIcon,
  WarningFilledIcon,
  WarningOutlineIcon,
  BucketIllustration,
  DocumentAddIllustration,
  DocumentErrorIllustration,
  EmptyCloudIllustration,
  ErrorCloudIllustration,
  NotificationsIllustration,
  SearchNarrowIllustration,
  SearchWideIllustration,
  TableAddIllustration,
  TableErrorIllustration,
  ZeroActivityNarrowIllustration,
  ZeroActivityWideIllustration,
} from "../components/icons";

// Internal preview/demo harness only — not part of the shipped component library.
// Keep this in sync with every export from components/icons (minus SpinnerIcon, which needs a
// dark/colored background to be visible and is previewed in the Button section instead) — it
// doubles as a visual regression check whenever a new icon is added.
const ALL_ICONS = [
  ArrowLeftIcon,
  BellIcon,
  BucketIcon,
  CalendarIcon,
  CaretFilledIcon,
  CaretIcon,
  CheckIcon,
  CheckmarkIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  ClockIcon,
  Close12Icon,
  CloseIcon,
  CommunityIcon,
  ComputeIcon,
  DeleteIcon,
  DotIcon,
  DownloadIcon,
  EditIcon,
  FailureFilledIcon,
  FailureOutlineIcon,
  HelpCircleIcon,
  InfoFilledIcon,
  InfoOutlineIcon,
  InfoIcon,
  LockIcon,
  MenuIcon,
  MinusIcon,
  MonitorIcon,
  MoreIcon,
  NetworkIcon,
  PinIcon,
  PlusIcon,
  ResizeIcon,
  SearchIcon,
  ServerIcon,
  PopoverArrowIcon,
  SortIcon,
  StatusAlertIcon,
  SuccessFilledIcon,
  SuccessOutlineIcon,
  TooltipArrowIcon,
  UserIcon,
  WarningFilledIcon,
  WarningOutlineIcon,
  BucketIllustration,
  DocumentAddIllustration,
  DocumentErrorIllustration,
  EmptyCloudIllustration,
  ErrorCloudIllustration,
  NotificationsIllustration,
  SearchNarrowIllustration,
  SearchWideIllustration,
  TableAddIllustration,
  TableErrorIllustration,
  ZeroActivityNarrowIllustration,
  ZeroActivityWideIllustration,
];

function ZeroErrorStateSection() {
  const [last, setLast] = useState("");
  const names = Object.keys(ZERO_ERROR_STATE_ILLUSTRATIONS) as ZeroErrorStateIllustrationName[];
  const frame = { border: "1px solid #E5E5EA", display: "flex", justifyContent: "center" } as const;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: 12, border: "1px solid #E5E5EA" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
        <div style={frame}>
          <ZeroErrorState
            illustration="errorCloud"
            title="Unable to load instances"
            description="Check your connection and try again."
            actions={
              <>
                <Button variant="secondary" onClick={() => setLast("Cancel")}>Cancel</Button>
                <Button onClick={() => setLast("Retry")}>Retry</Button>
              </>
            }
          />
        </div>
        <div style={frame}>
          <ZeroErrorState
            illustration="emptyCloud"
            title="No instances yet"
            description={
              <>
                Instances you create will appear here. <a href="#zero-error">Learn how to create one</a>
              </>
            }
          />
        </div>
        <div style={frame}>
          <ZeroErrorState
            illustration={null}
            title="No records yet"
            description="Create a record to get started."
            actions={<Button onClick={() => setLast("Create record")}>Create record</Button>}
          />
        </div>
        <div style={frame}>
          <ZeroErrorState illustration={null} title="No results" description="Try a different search term or clear your filters." />
        </div>
        <div style={frame}>
          <ZeroErrorState
            illustration="searchWide"
            title="No matching buckets"
            description="Try a different search term."
            actions={<Button size="small" variant="secondary" onClick={() => setLast("Clear filters (small)")}>Clear filters</Button>}
          />
        </div>
      </div>
      <div style={{ fontSize: 12, color: "#696970" }}>Last action: {last || "none"}</div>
      <h3 className="type-heading-s" style={{ margin: 0 }}>All 12 illustrations</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 8 }}>
        {names.map((name) => (
          <div key={name} style={frame}>
            <ZeroErrorState illustration={name} title={name} />
          </div>
        ))}
      </div>
    </div>
  );
}

function PaginationDemos() {
  const [tablePage, setTablePage] = useState(1);
  const [tableSize, setTableSize] = useState(20);
  const [listPage, setListPage] = useState(1);
  const [listSize, setListSize] = useState(10);
  const [selected, setSelected] = useState<number[]>([]);
  const [selectedOnly, setSelectedOnly] = useState(false);
  const items = Array.from({ length: 20 }, (_, i) => i + 1);
  const shown = selectedOnly ? items.filter((i) => selected.includes(i)) : items;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <p className="type-label-bold-s">Table (50 items) — page {tablePage}, size {tableSize}</p>
        <Pagination length={50} pageIndex={tablePage} onPageChange={setTablePage} pageSize={tableSize} onPageSizeChange={(s, p) => { setTableSize(s); setTablePage(p); }} />
      </div>
      <div>
        <p className="type-label-bold-s">List (uncontrolled, 95 items)</p>
        <Pagination variant="list" length={95} defaultPageSize={10} />
      </div>
      <div>
        <p className="type-label-bold-s">List, controlled — page {listPage}, size {listSize}</p>
        <Pagination variant="list" length={95} pageIndex={listPage} onPageChange={setListPage} pageSize={listSize} onPageSizeChange={(s, p) => { setListSize(s); setListPage(p); }} />
      </div>
      <div>
        <p className="type-label-bold-s">Disabled / empty</p>
        <Pagination disabled />
        <div style={{ height: 8 }} />
        <Pagination length={0} />
      </div>
      <div>
        <p className="type-label-bold-s">List selected — click items to toggle, Select/Deselect/Selected only drive the list below</p>
        <Pagination
          variant="list"
          selectable
          length={items.length}
          selectedCount={selected.length}
          onSelectAll={() => setSelected(items)}
          onDeselectAll={() => setSelected([])}
          selectedOnly={selectedOnly}
          onSelectedOnlyChange={setSelectedOnly}
        />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, paddingTop: 8 }}>
          {shown.map((i) => (
            <Button key={i} variant={selected.includes(i) ? "primary" : "secondary"} size="small" onClick={() => setSelected((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]))}>
              Item {i}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContentPanelDemos() {
  const [log, setLog] = useState("none");
  const [controlled, setControlled] = useState(false);
  const body = (
    <p className="type-body-regular" style={{ margin: 0 }}>
      Panel body content goes here. The body height is intrinsic.
    </p>
  );
  const download = { id: "download", label: "Download", icon: <DownloadIcon size={20} />, onClick: () => setLog("download") };
  const edit = { id: "edit", label: "Edit", icon: <EditIcon size={20} />, onClick: () => setLog("edit") };
  const del = { id: "delete", label: "Delete", icon: <DeleteIcon size={20} />, onClick: () => setLog("delete") };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: 16, background: "#F5F5F5", maxWidth: 642 }}>
      <p className="type-body-regular" style={{ margin: 0 }}>Last action: {log}</p>
      <ContentPanel
        title="Default — download + menu"
        actions={[download, { id: "rename", label: "Rename", placement: "menu", onClick: () => setLog("rename") }, { id: "dup", label: "Duplicate", placement: "menu", onClick: () => setLog("duplicate") }, { id: "arch", label: "Archive (disabled)", placement: "menu", disabled: true, onClick: () => setLog("archive") }]}
      >
        {body}
      </ContentPanel>
      <ContentPanel title="Borderless" type="borderless" actions={[download, { id: "more", label: "Share", placement: "menu", onClick: () => setLog("share") }]}>
        {body}
      </ContentPanel>
      <ContentPanel title="Starts collapsed" defaultExpanded={false} actions={[download]}>
        {body}
      </ContentPanel>
      <ContentPanel title="Three icons, no menu" actions={[download, edit, del]}>
        {body}
      </ContentPanel>
      <ContentPanel title="Four icons — fourth demoted to menu" actions={[download, edit, del, { id: "x", label: "Export CSV", icon: <PlusIcon size={20} />, onClick: () => setLog("export") }]}>
        {body}
      </ContentPanel>
      <ContentPanel title="Not expandable" expandable={false} actions={[download]}>
        {body}
      </ContentPanel>
      <ContentPanel title="Header only (no body)" actions={[download]} />
      <ContentPanel title={`Controlled — ${controlled ? "expanded" : "collapsed"}`} expanded={controlled} onExpandedChange={setControlled}>
        {body}
      </ContentPanel>
    </div>
  );
}

function PreviewSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <h2 className="type-heading-m" style={{ margin: 0 }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function LongPlaceholderContent() {
  return (
    <>
      {Array.from({ length: 150 }).map((_, i) => (
        <p key={i} className="type-body-regular">
          Placeholder page content block {i + 1}. This paragraph exists only to give the page enough
          height to scroll, so the shell's sticky/scroll behavior can be verified.
        </p>
      ))}
    </>
  );
}

function ShortPlaceholderContent() {
  return <p className="type-body-regular">Just one short paragraph of placeholder content.</p>;
}

// Rendered in isolation via ?frame=template&variant=..., one level down inside each iframe in
// BreakpointPreview below. Tailwind's desktop:/tablet: breakpoints are real viewport media queries,
// not container queries, so a width-constrained <div> in the main page can't trigger GlobalHeader/
// SideNavigation/GlobalFooter's mobile/tablet layouts — only an iframe gives that subtree its own
// independent viewport width to key off of.
function TemplateFrame({ variant }: { variant: "long" | "short" }) {
  const [selectedPageId, setSelectedPageId] = useState("linodes");
  const [pinned, setPinned] = useState(true);
  return (
    <DefaultCmPageTemplate
      sideNavProps={{ selectedPageId, onSelectPage: setSelectedPageId, pinned, onPinToggle: setPinned }}
    >
      {variant === "long" ? <LongPlaceholderContent /> : <ShortPlaceholderContent />}
    </DefaultCmPageTemplate>
  );
}

function BreakpointPreview({
  title,
  width,
  height,
  variant,
}: {
  title: string;
  width: number;
  height: number;
  variant: "long" | "short";
}) {
  return (
    <div>
      <p className="type-body-regular" style={{ margin: "0 0 8px" }}>
        {title} ({width}px)
      </p>
      <iframe
        src={`?frame=template&variant=${variant}`}
        width={width}
        height={height}
        style={{ border: "1px solid #E5E5EA", display: "block", maxWidth: "100%" }}
        title={`${title} preview`}
      />
    </div>
  );
}

// Native CSS `resize` on the wrapper, with the iframe filling it at 100%/100% — dragging the
// bottom-right handle changes the iframe's own viewport width/height live, so GlobalHeader/
// SideNavigation/GlobalFooter's real breakpoints react in real time instead of only showing fixed
// snapshots.
function ResizableTemplatePreview({ title, variant }: { title: string; variant: "long" | "short" }) {
  return (
    <div>
      <p className="type-body-regular" style={{ margin: "0 0 8px" }}>
        {title} — drag the bottom-right corner to resize and watch the layout respond live.
      </p>
      <div
        style={{
          resize: "both",
          overflow: "hidden",
          border: "1px solid #E5E5EA",
          width: 1280,
          height: 800,
          maxWidth: "100%",
          minWidth: 320,
          minHeight: 300,
        }}
      >
        <iframe
          src={`?frame=template&variant=${variant}`}
          style={{ width: "100%", height: "100%", border: "none", display: "block" }}
          title={`${title} preview`}
        />
      </div>
    </div>
  );
}

const TAG_OPTIONS = [
  { value: "apple", label: "apple (fruit)" },
  { value: "apricot", label: "apricot" },
  { value: "banana", label: "banana" },
  { value: "cherry", label: "cherry" },
];

function TagSection() {
  const [removed, setRemoved] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: 12, border: "1px solid #E5E5EA" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        <Tag label="Tag label" onRemove={() => setRemoved(true)} />
        <Tag label="Tag label" icon={<LockIcon />} />
        <Tag label="Tag label" invalid />
        <Tag label="Tag label" disabled />
        <Tag label="Tag label" readOnly />
        <Tag label="Tag label" removable={false} />
        <Tag label="+7" more onClick={() => undefined} />
      </div>
      <p className="type-label-regular-s">Remove clicked on first tag: {String(removed)}</p>
    </div>
  );
}

function TagInputSection() {
  const threeTags: TagInputTag[] = [{ value: "Tag one" }, { value: "Tag two" }, { value: "Tag three" }];
  const manyTags: TagInputTag[] = Array.from({ length: 12 }, (_, i) => ({ value: `Tag ${i + 1}` }));
  const [controlled, setControlled] = useState<TagInputTag[]>([{ value: "apple", label: "apple (fruit)" }, { value: "kiwi" }]);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA" }}>
      <div style={{ width: 416 }}>
        <TagInput />
      </div>
      <div style={{ width: 416 }}>
        <TagInput label="Label" labelInfoIcon labelInfoText="More information" placeholder="Placeholder text" helperText="Hint text" options={TAG_OPTIONS} />
      </div>
      <div style={{ width: 416 }}>
        <TagInput label="Label" labelPosition="left" placeholder="Placeholder text" options={TAG_OPTIONS} />
      </div>
      <div style={{ width: 416 }}>
        <TagInput label="Label (controlled)" options={TAG_OPTIONS} tags={controlled} onChange={setControlled} helperText={`${controlled.length} tag(s): ${controlled.map((t) => t.value).join(", ")}`} />
      </div>
      <div style={{ width: 416 }}>
        <TagInput label="Label" defaultTags={threeTags} />
      </div>
      <div style={{ width: 416 }}>
        <TagInput label="Label (multiline)" defaultTags={manyTags} />
      </div>
      <div style={{ width: 416 }}>
        <TagInput label="Label" labelPosition="left" defaultTags={[...threeTags.slice(0, 2), { value: "Tag three", invalid: true }]} errorText="Warning text" />
      </div>
      <div style={{ width: 416 }}>
        <TagInput label="Label (locked first tag)" defaultTags={[{ value: "system", icon: <LockIcon />, removable: false }, { value: "custom" }]} creatable={false} options={TAG_OPTIONS} helperText="Options only (creatable=false)" />
      </div>
      <div style={{ width: 416 }}>
        <TagInput label="Label" defaultTags={threeTags} disabled helperText="Hint text" />
      </div>
      <div style={{ width: 416 }}>
        <TagInput label="Label" labelPosition="left" defaultTags={threeTags} disabled />
      </div>
      <div style={{ width: 416 }}>
        <TagInput label="Label" defaultTags={threeTags} readOnly />
      </div>
      <div style={{ width: 416 }}>
        <TagInput defaultTags={threeTags} readOnly />
      </div>
      <div style={{ width: 416 }}>
        <TagInput defaultTags={threeTags} />
      </div>
    </div>
  );
}

function TextAreaSection() {
  const [controlledValue, setControlledValue] = useState("Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.");
  const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA" }}>
      <div style={{ width: 416 }}>
        <TextArea />
      </div>
      <div style={{ width: 416 }}>
        <TextArea label="Label" placeholder="Placeholder text" helperText="Hint text" />
      </div>
      <div style={{ width: 416 }}>
        <TextArea label="Label" labelPosition="left" placeholder="Placeholder text" />
      </div>
      <div style={{ width: 416 }}>
        <TextArea label="Label (controlled)" labelInfoIcon infoIcon infoText="More information about this field" value={controlledValue} onChange={setControlledValue} />
      </div>
      <div style={{ width: 416 }}>
        <TextArea label="Label" defaultValue={lorem} errorText="Warning text" />
      </div>
      <div style={{ width: 416 }}>
        <TextArea label="Label" labelPosition="left" defaultValue={lorem} errorText="Warning text" />
      </div>
      <div style={{ width: 416 }}>
        <TextArea label="Label" defaultValue={lorem} disabled helperText="Hint text" />
      </div>
      <div style={{ width: 416 }}>
        <TextArea label="Label" defaultValue={lorem} readOnly helperText="Hint text" />
      </div>
      <div style={{ width: 416 }}>
        <TextArea defaultValue={lorem} readOnly />
      </div>
      <div style={{ width: 416 }}>
        <TextArea label="Label" labelPosition="left" defaultValue={lorem} readOnly />
      </div>
      <div style={{ width: 416 }}>
        <TextArea label="Five rows, no clear button" rows={5} clearable={false} defaultValue="Resize me with the corner handle" />
      </div>
    </div>
  );
}

function NumericSpinnerSection() {
  const [controlled, setControlled] = useState<number | null>(1000);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA" }}>
      <div style={{ width: 120 }}>
        <NumericSpinner label="Label" />
      </div>
      <div style={{ width: 120 }}>
        <NumericSpinner label="Label" defaultValue={1000} />
      </div>
      <div style={{ width: 120 }}>
        <NumericSpinner />
      </div>
      <div style={{ width: 168 }}>
        <NumericSpinner label="Label" labelPosition="left" defaultValue={1000} />
      </div>
      <div style={{ width: 160 }}>
        <NumericSpinner label="Label" labelInfoIcon infoText="More information about this field" defaultValue={5} helperText="Hint text" />
      </div>
      <div style={{ width: 160 }}>
        <NumericSpinner label="Min 0, max 10, step 2" min={0} max={10} step={2} defaultValue={4} />
      </div>
      <div style={{ width: 160 }}>
        <NumericSpinner label="Step 0.25" step={0.25} defaultValue={1} />
      </div>
      <div style={{ width: 160 }}>
        <NumericSpinner label={`Controlled: ${controlled ?? "empty"}`} value={controlled} onChange={setControlled} />
      </div>
      <div style={{ width: 120 }}>
        <NumericSpinner label="Label" defaultValue={1000} errorText="Warning text" />
      </div>
      <div style={{ width: 120 }}>
        <NumericSpinner label="Label" defaultValue={1000} disabled />
      </div>
      <div style={{ width: 120 }}>
        <NumericSpinner label="Label" disabled />
      </div>
      <div style={{ width: 120 }}>
        <NumericSpinner label="Label" defaultValue={1000} readOnly />
      </div>
      <div style={{ width: 168 }}>
        <NumericSpinner label="Label" labelPosition="left" defaultValue={1000} readOnly />
      </div>
    </div>
  );
}

function TextFieldSection() {
  const [controlledValue, setControlledValue] = useState("Input text");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA" }}>
      <div style={{ width: 260 }}>
        <TextField label="Label" placeholder="Placeholder" />
      </div>
      <div style={{ width: 260 }}>
        <TextField label="Label" value={controlledValue} onChange={setControlledValue} helperText="Hint text" />
      </div>
      <div style={{ width: 320 }}>
        <TextField label="Label" labelPosition="left" defaultValue="Input text" />
      </div>
      <div style={{ width: 260 }}>
        <TextField label="Label" defaultValue="Input text" errorText="Warning text" />
      </div>
      <div style={{ width: 260 }}>
        <TextField label="Label" defaultValue="Input text" disabled helperText="Hint text" />
      </div>
      <div style={{ width: 260 }}>
        <TextField label="Label" defaultValue="Input text" readOnly infoIcon infoText="More information about this field" />
      </div>
      <div style={{ width: 260 }}>
        <TextField placeholder="No label, no info icon" />
      </div>
      <div style={{ width: 260 }}>
        <TextField label="Label" placeholder="With info icon" infoIcon infoText="More information about this field" />
      </div>
    </div>
  );
}

const REGION_OPTIONS: SelectOption[] = [
  { value: "us-east", label: "US, Newark, NJ (us-east)", icon: <ServerIcon size={16} /> },
  { value: "us-southeast", label: "US, Atlanta, GA (us-southeast)", icon: <ServerIcon size={16} /> },
  { value: "eu-central", label: "GE, Frankfurt (eu-central)", icon: <NetworkIcon size={16} /> },
  { value: "fr-par", label: "FR, Paris (fr-par)", icon: <NetworkIcon size={16} /> },
  { value: "gb-lon", label: "GB, London (gb-lon)", icon: <NetworkIcon size={16} />, disabled: true },
];

function isoDay(offsetFromToday: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetFromToday);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function DatePickerSection() {
  const [picked, setPicked] = useState<string | null>("2026-12-12");
  const [applied, setApplied] = useState<string>("none");
  const row = { display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA", alignItems: "flex-start" } as const;
  const col = { display: "flex", flexDirection: "column", gap: 8, alignItems: "center" } as const;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p className="type-label-bold-s">Figma states: Default, Hover (hover it), Filled, Focus (Tab to it or open it), Disabled</p>
      <div style={row}>
        <div style={col}><DatePicker aria-label="Default" /><span className="type-label-regular-s">Default</span></div>
        <div style={col}><DatePicker aria-label="Filled" defaultValue="2026-12-12" /><span className="type-label-regular-s">Filled</span></div>
        <div style={col}><DatePicker aria-label="Disabled" disabled /><span className="type-label-regular-s">Disabled</span></div>
      </div>
      <p className="type-label-bold-s">Open panel (stays open after a pick; Esc, outside click or the icon closes it)</p>
      <div style={{ ...row, minHeight: 360, justifyContent: "flex-end" }}>
        <div style={col}>
          <DatePicker aria-label="Controlled" value={picked} onChange={setPicked} />
          <span className="type-label-regular-s">Value: {picked ?? "none"}</span>
        </div>
      </div>
      <p className="type-label-bold-s">With time + Cancel / Apply (committed only on Apply)</p>
      <div style={{ ...row, minHeight: 440, justifyContent: "flex-end" }}>
        <div style={col}>
          <DatePicker aria-label="With time" showTime showActions timeZones={["UTC", "Europe/Warsaw"]} onApply={(p) => setApplied(JSON.stringify(p))} />
          <span className="type-label-regular-s">Applied: {applied}</span>
        </div>
      </div>
    </div>
  );
}

function CalendarSection() {
  const [single, setSingle] = useState<CalendarValue>("2022-12-12");
  const [range, setRange] = useState<CalendarValue>({ start: "2022-12-29", end: "2023-01-04" });
  const [monthRange, setMonthRange] = useState<CalendarValue>({ start: "2022-08", end: "2022-11" });
  const [presetRange, setPresetRange] = useState<CalendarValue>({ start: "2022-12-29", end: "2023-01-04" });
  const [lastPreset, setLastPreset] = useState<string>("none");
  const [applied, setApplied] = useState<string>("none");
  const [bounded, setBounded] = useState<CalendarValue>(null);

  const presets: CalendarPreset[] = DEFAULT_CALENDAR_PRESETS.map((preset) => {
    const days: Record<string, number> = { "last-day": 1, "last-7-days": 7, "last-30-days": 30, "last-60-days": 60, "last-90-days": 90 };
    const n = days[preset.id];
    return n ? { ...preset, value: { start: isoDay(-(n - 1)), end: isoDay(0) } } : preset;
  });

  const show = (value: CalendarValue) => (typeof value === "string" ? value : value ? `${value.start ?? "-"} → ${value.end ?? "(pick an end)"}` : "none");
  const box = { display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA", alignItems: "flex-start" } as const;
  const col = { display: "flex", flexDirection: "column", gap: 8 } as const;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p className="type-label-bold-s">Figma variants: Single day, Days range, Month range, With presets (hover a day, click to pick)</p>
      <div style={box}>
        <div style={col}>
          <Calendar aria-label="Single day" value={single} onChange={setSingle} defaultMonth="2022-12" />
          <span className="type-label-regular-s">Value: {show(single)}</span>
        </div>
        <div style={col}>
          <Calendar aria-label="Days range" selection="range" value={range} onChange={setRange} defaultMonth="2022-12" />
          <span className="type-label-regular-s">Value: {show(range)}</span>
        </div>
      </div>
      <div style={box}>
        <div style={col}>
          <Calendar aria-label="Month range" selection="range" view="month" value={monthRange} onChange={setMonthRange} defaultMonth="2022-01" />
          <span className="type-label-regular-s">Value: {show(monthRange)}</span>
        </div>
      </div>
      <div style={box}>
        <div style={col}>
          <Calendar
            aria-label="With presets"
            selection="range"
            presets={presets}
            value={presetRange}
            onChange={setPresetRange}
            onPresetSelect={(preset) => setLastPreset(preset.label)}
            defaultMonth="2022-12"
          />
          <span className="type-label-regular-s">
            Value: {show(presetRange)} · last preset clicked: {lastPreset} (presets with no value only fire the callback)
          </span>
        </div>
      </div>
      <p className="type-label-bold-s">With presets + time row + Cancel/Apply (Figma 161:12839 in full)</p>
      <div style={box}>
        <div style={col}>
          <Calendar
            aria-label="With presets and time"
            selection="range"
            presets={presets}
            value={presetRange}
            onChange={setPresetRange}
            defaultMonth="2022-12"
            showTime
            defaultStartTime="08:15"
            defaultEndTime="16:45"
            timeZones={["UTC", "Europe/Warsaw", "America/New_York", "Asia/Tokyo"]}
            defaultTimeZone="Europe/Warsaw"
            showActions
            onApply={(p) => setApplied(JSON.stringify(p))}
            onCancel={() => setApplied("cancelled")}
          />
          <span className="type-label-regular-s">Last Apply/Cancel: {applied}</span>
        </div>
        <div style={col}>
          <Calendar aria-label="Single with time" showTime showActions defaultMonth="2022-12" defaultStartTime="09:00" onApply={(p) => setApplied(JSON.stringify(p))} />
        </div>
      </div>
      <p className="type-label-bold-s">Single month with a range, min/max and a disabled rule (weekends)</p>
      <div style={box}>
        <div style={col}>
          <Calendar
            aria-label="Bounded"
            selection="range"
            months={1}
            value={bounded}
            onChange={setBounded}
            defaultMonth="2022-12"
            min="2022-12-05"
            max="2023-01-20"
            isDisabled={(iso) => {
              const [y, m, d] = iso.split("-").map(Number);
              const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
              return weekday === 0 || weekday === 6;
            }}
          />
          <span className="type-label-regular-s">Value: {show(bounded)} (min 2022-12-05, max 2023-01-20, weekends disabled)</span>
        </div>
        <div style={col}>
          <Calendar aria-label="Uncontrolled single" defaultValue="2022-08-15" defaultMonth="2022-08" />
          <span className="type-label-regular-s">Uncontrolled, no value readout</span>
        </div>
      </div>
    </div>
  );
}

function TimePickerSection() {
  const [controlled, setControlled] = useState<string | null>("08:15");
  const [lastInvalid, setLastInvalid] = useState<string | null>(null);
  const [business, setBusiness] = useState<string | null>(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p className="type-label-bold-s">Figma states: Default, Hover (move the mouse over it), Focus (click), Selected, Disabled, Error, Read only</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA", alignItems: "flex-start" }}>
        <TimePicker aria-label="Default" />
        <TimePicker aria-label="Selected" defaultValue="08:15" />
        <TimePicker aria-label="Disabled" defaultValue="08:15" disabled />
        <TimePicker aria-label="Error" defaultValue="08:15" errorText="Warning text" />
        <TimePicker aria-label="Read only" defaultValue="08:15" readOnly />
      </div>
      <p className="type-label-bold-s">Label, helper text, info icon</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA", alignItems: "flex-start" }}>
        <TimePicker label="Start time" helperText="Local time" infoIcon infoText="When the maintenance window begins" />
        <TimePicker label="Start time" labelPosition="left" defaultValue="13:30" />
        <TimePicker label="Start time" defaultValue="13:30" readOnly infoIcon infoText="Set by the schedule" />
        <TimePicker label="Start time" defaultValue="13:30" disabled helperText="Hint text" />
      </div>
      <p className="type-label-bold-s">Controlled — value: {controlled === null ? "null" : controlled}. Type e.g. "9:45 pm", or something invalid like "25:00" (red border, onChange does not fire; last invalid text: {lastInvalid ?? "none"})</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA", alignItems: "flex-start" }}>
        <TimePicker label="Controlled" value={controlled} onChange={setControlled} onInvalidInput={setLastInvalid} />
        <Button variant="secondary" size="small" onClick={() => setControlled("20:15")}>Set 20:15</Button>
        <Button variant="secondary" size="small" onClick={() => setControlled(null)}>Clear</Button>
      </div>
      <p className="type-label-bold-s">Options: 24h, seconds, steps, min/max (09:00–17:30)</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA", alignItems: "flex-start" }}>
        <TimePicker label="24-hour" format="24h" defaultValue="20:15" />
        <TimePicker label="With seconds" seconds defaultValue="08:15:30" />
        <TimePicker label="24h + seconds" format="24h" seconds defaultValue="20:15:45" />
        <TimePicker label="Every 30 min" minuteStep={30} />
        <TimePicker label="Every 2 hours" hourStep={2} minuteStep={60} />
        <TimePicker label="Business hours" min="09:00" max="17:30" value={business} onChange={setBusiness} helperText="Between 9:00 AM and 5:30 PM" />
      </div>
    </div>
  );
}

function SelectSection() {
  const [controlledValue, setControlledValue] = useState<string | null>("item-2");
  const [tagOptions, setTagOptions] = useState<SelectOption[]>([
    { value: "prod", label: "production" },
    { value: "staging", label: "staging" },
  ]);
  const [tagValue, setTagValue] = useState<string | null>("prod");
  const [createdLog, setCreatedLog] = useState<string[]>([]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA" }}>
        <div style={{ width: 260 }}>
          <Select label="Label" placeholder="Select" />
        </div>
        <div style={{ width: 260 }}>
          <Select
            label="Label"
            value={controlledValue}
            onChange={(v) => setControlledValue(v)}
            helperText="Hint text"
          />
        </div>
        <div style={{ width: 320 }}>
          <Select label="Label" labelPosition="left" options={REGION_OPTIONS} defaultValue="us-east" />
        </div>
        <div style={{ width: 260 }}>
          <Select label="Label" errorText="This field is required" />
        </div>
        <div style={{ width: 260 }}>
          <Select label="Label" defaultValue="item-1" disabled helperText="Hint text" />
        </div>
        <div style={{ width: 260 }}>
          <Select label="Label" defaultValue="item-1" readOnly infoIcon infoText="More information about this field" />
        </div>
        <div style={{ width: 260 }}>
          <Select placeholder="No label, no info icon" />
        </div>
        <div style={{ width: 280 }}>
          <Select label="Label" options={REGION_OPTIONS} placeholder="With icons + info icon" infoIcon infoText="More information about this field" />
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA" }}>
        <div style={{ width: 260 }}>
          <p className="type-label-bold-s" style={{ margin: "0 0 8px" }}>
            Not creatable (type "xyz" — empty state)
          </p>
          <Select placeholder="Type to filter" />
        </div>
        <div style={{ width: 280 }}>
          <p className="type-label-bold-s" style={{ margin: "0 0 8px" }}>
            Creatable — type a new tag and hit Enter
          </p>
          <Select
            options={tagOptions}
            value={tagValue}
            onChange={(v) => setTagValue(v)}
            creatable
            onCreateOption={(query) => {
              const option: SelectOption = { value: query, label: query };
              setTagOptions((prev) => [...prev, option]);
              setTagValue(query);
              setCreatedLog((prev) => [...prev, query]);
            }}
            placeholder="Select or create a tag"
          />
          {createdLog.length > 0 && (
            <p className="type-label-regular-xs" style={{ margin: "8px 0 0", color: "#696970" }}>
              Created: {createdLog.join(", ")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

const SEARCH_SUGGESTIONS = ["DNS", "DNS servers", "DNS locales", "DNS over HTTPS"];

function SearchSection() {
  const [controlledValue, setControlledValue] = useState("DNS servers");
  const [submittedLog, setSubmittedLog] = useState<string[]>([]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA" }}>
        <div style={{ width: 260 }}>
          <p className="type-label-bold-s" style={{ margin: "0 0 8px" }}>
            Default (no dropdown feature)
          </p>
          <Search placeholder="Search" />
        </div>
        <div style={{ width: 260 }}>
          <p className="type-label-bold-s" style={{ margin: "0 0 8px" }}>
            Controlled, with helper text
          </p>
          <Search value={controlledValue} onChange={setControlledValue} helperText="Hint text" />
        </div>
        <div style={{ width: 260 }}>
          <p className="type-label-bold-s" style={{ margin: "0 0 8px" }}>
            Disabled
          </p>
          <Search defaultValue="" disabled helperText="Hint text" />
        </div>
        <div style={{ width: 260 }}>
          <p className="type-label-bold-s" style={{ margin: "0 0 8px" }}>
            Error
          </p>
          <Search defaultValue="Search" errorText="Warning text" />
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA" }}>
        <div style={{ width: 260 }}>
          <p className="type-label-bold-s" style={{ margin: "0 0 8px" }}>
            With suggestions — type "DNS"
          </p>
          <Search
            defaultValue="DNS3"
            suggestions={SEARCH_SUGGESTIONS}
            onSelectSuggestion={(s) => setSubmittedLog((prev) => [...prev, `selected: ${s}`])}
            onSearch={(v) => setSubmittedLog((prev) => [...prev, `searched: ${v}`])}
          />
        </div>
        <div style={{ width: 260 }}>
          <p className="type-label-bold-s" style={{ margin: "0 0 8px" }}>
            With suggestions — no matches (type "xyz")
          </p>
          <Search suggestions={SEARCH_SUGGESTIONS} />
        </div>
        {submittedLog.length > 0 && (
          <p className="type-label-regular-xs" style={{ margin: 0, width: "100%", color: "#696970" }}>
            Events: {submittedLog.join(" · ")}
          </p>
        )}
      </div>
    </div>
  );
}

function CheckboxSection() {
  const [controlledChecked, setControlledChecked] = useState(true);
  const [items, setItems] = useState([true, false, false]);
  const allChecked = items.every(Boolean);
  const someChecked = items.some(Boolean);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, padding: 12, border: "1px solid #E5E5EA" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
        <Checkbox label="Unchecked" defaultChecked={false} />
        <Checkbox label="Checked" defaultChecked={true} />
        <Checkbox label="Indeterminate" indeterminate />
        <Checkbox
          label={`Controlled (${controlledChecked ? "checked" : "unchecked"})`}
          checked={controlledChecked}
          onChange={setControlledChecked}
        />
        <Checkbox label="Disabled unchecked" disabled />
        <Checkbox label="Disabled checked" defaultChecked disabled />
        <Checkbox label="Read-only unchecked" readOnly />
        <Checkbox label="Read-only checked" defaultChecked readOnly />
        <Checkbox label="With info icon" infoIcon infoText="More information about this option" />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 24 }}>
        <span className="type-body-regular">Small size:</span>
        <Checkbox size="small" label="Unchecked" />
        <Checkbox size="small" label="Checked" defaultChecked />
        <Checkbox size="small" label="Indeterminate" indeterminate />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span className="type-body-regular">Select-all pattern (indeterminate driven by children):</span>
        <Checkbox
          label="Select all"
          checked={allChecked}
          indeterminate={someChecked && !allChecked}
          onChange={(checked) => {
            setItems(items.map(() => checked));
          }}
        />
        <div style={{ display: "flex", gap: 16, paddingLeft: 24 }}>
          {items.map((checked, i) => (
            <Checkbox
              key={i}
              label={`Item ${i + 1}`}
              checked={checked}
              onChange={(next) => {
                setItems(items.map((v, idx) => (idx === i ? next : v)));
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function RadioButtonSection() {
  const [plan, setPlan] = useState("basic");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, padding: 12, border: "1px solid #E5E5EA" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
        <RadioButton name="static-demo" label="Unselected" />
        <RadioButton name="static-demo-2" label="Selected" defaultChecked />
        <RadioButton name="static-demo" label="Disabled unselected" disabled />
        <RadioButton name="static-demo-2" label="Disabled selected" defaultChecked disabled />
        <RadioButton name="static-demo" label="Read-only unselected" readOnly />
        <RadioButton name="static-demo-2" label="Read-only selected" defaultChecked readOnly />
        <RadioButton label="With info icon" infoIcon infoText="More information about this option" />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 24 }}>
        <span className="type-body-regular">Small size:</span>
        <RadioButton size="small" name="static-demo-small" label="Unselected" />
        <RadioButton size="small" name="static-demo-small" label="Selected" defaultChecked />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span className="type-body-regular">Controlled group (shared state, current: {plan}):</span>
        <div style={{ display: "flex", gap: 16 }}>
          <RadioButton
            name="plan"
            label="Basic"
            checked={plan === "basic"}
            onChange={() => setPlan("basic")}
          />
          <RadioButton
            name="plan"
            label="Pro"
            checked={plan === "pro"}
            onChange={() => setPlan("pro")}
          />
          <RadioButton
            name="plan"
            label="Enterprise"
            checked={plan === "enterprise"}
            onChange={() => setPlan("enterprise")}
          />
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span className="type-body-regular">Uncontrolled group (native `name` grouping, no state wiring):</span>
        <div style={{ display: "flex", gap: 16 }}>
          <RadioButton name="uncontrolled-demo" label="Option A" defaultChecked />
          <RadioButton name="uncontrolled-demo" label="Option B" />
          <RadioButton name="uncontrolled-demo" label="Option C" />
        </div>
      </div>
    </div>
  );
}

const BADGE_COLORS: BadgeColor[] = ["ultramarine", "purple", "pink", "neutral", "amber", "green", "red"];
const BADGE_TYPES: BadgeType[] = ["subtle", "accent"];

const PROGRESS_STATES: { state: ProgressBarState; value: number; title: string; meta?: string }[] = [
  { state: "empty", value: 0, title: "Property deploying...", meta: "Est. 1 minute left" },
  { state: "in-progress", value: 56, title: "Property deploying...", meta: "Est. 1 minute left" },
  { state: "success", value: 100, title: "Property successfully deployed!" },
  { state: "error", value: 40, title: "Error deploying property!" },
];

function ProgressBarSection() {
  const [value, setValue] = useState(30);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, padding: 12, border: "1px solid #E5E5EA" }}>
      {(["large", "small"] as const).map((size) => (
        <div key={size} style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 400 }}>
          <span className="type-body-regular">Line only, {size}:</span>
          {PROGRESS_STATES.map(({ state, value: v }) => (
            <ProgressBar key={state} size={size} state={state} value={v} aria-label={`${state} (${size})`} />
          ))}
          <span className="type-body-regular">With title, description and link, {size}:</span>
          {PROGRESS_STATES.map(({ state, value: v, title, meta }) => (
            <ProgressBar
              key={state}
              size={size}
              state={state}
              value={v}
              title={title}
              meta={meta}
              description="Optional text lorem ipsum"
              link={<a href="#">Optional link</a>}
            />
          ))}
        </div>
      ))}
      <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 400 }}>
        <span className="type-body-regular">Controlled, state derived from value ({value}%):</span>
        <ProgressBar
          value={value}
          title={value >= 100 ? "Property successfully deployed!" : "Property deploying..."}
          meta="Est. 1 minute left"
        />
        <div style={{ display: "flex", gap: 8 }}>
          <button type="button" className="type-body-regular" onClick={() => setValue((v) => Math.max(0, v - 25))}>
            -25
          </button>
          <button type="button" className="type-body-regular" onClick={() => setValue((v) => Math.min(100, v + 25))}>
            +25
          </button>
        </div>
      </div>
    </div>
  );
}

function SwitchSection() {
  const [on, setOn] = useState(true);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, padding: 12, border: "1px solid #E5E5EA" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
        <Switch label="Off" />
        <Switch label="On" defaultChecked />
        <Switch label="Disabled off" disabled />
        <Switch label="Disabled on" defaultChecked disabled />
        <Switch aria-label="No label" defaultChecked />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 24 }}>
        <span className="type-body-regular">Small size:</span>
        <Switch size="small" label="Off" />
        <Switch size="small" label="On" defaultChecked />
        <Switch size="small" label="Disabled off" disabled />
        <Switch size="small" label="Disabled on" defaultChecked disabled />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <Switch label={`Controlled (${on ? "on" : "off"})`} checked={on} onChange={setOn} />
        <button type="button" className="type-body-regular" onClick={() => setOn((v) => !v)}>
          Toggle from outside
        </button>
      </div>
    </div>
  );
}

function BadgeSection() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, padding: 12, border: "1px solid #E5E5EA" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span className="type-body-regular">All type &times; color combinations:</span>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {BADGE_TYPES.map((type) => (
            <div key={type} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
              {BADGE_COLORS.map((color) => (
                <Badge key={color} type={type} color={color} label={`${type} / ${color}`} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <span className="type-body-regular">With icon:</span>
        <Badge type="subtle" color="green" icon label="Active" />
        <Badge type="accent" color="red" icon label="Failed" />
        <Badge type="subtle" color="amber" icon label="Pending" />
      </div>
    </div>
  );
}

const CRUMBS: BreadcrumbsItem[] = [
  { id: "compute", label: "Compute", href: "#compute" },
  { id: "instances", label: "Instances", badge: "beta", href: "#instances" },
  { id: "web-1", label: "web-server-01" },
];

function BreadcrumbsSection() {
  const [trail, setTrail] = useState<BreadcrumbsItem[]>(CRUMBS);
  const [lastNav, setLastNav] = useState("none");
  const [renamed, setRenamed] = useState("none");
  const demo = (n: number): BreadcrumbsItem[] =>
    [...Array.from({ length: n - 1 }, (_, i) => ({ id: `b${i}`, label: "Breadcrumb" })), { id: "last", label: "Last Item Title" }];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Breadcrumbs key={n} items={demo(n)} />
      ))}
      <p className="type-label-bold-s">Interactive (nav + badge + editable last item)</p>
      <Breadcrumbs
        items={trail}
        editable
        onNavigate={(item) => setLastNav(item.label)}
        onRename={(title) => {
          setRenamed(title);
          setTrail((t) => t.map((it, i) => (i === t.length - 1 ? { ...it, label: title } : it)));
        }}
      />
      <p className="type-label-regular-s" data-testid="crumbs-state">
        Last navigated: {lastNav} · Renamed to: {renamed}
      </p>
    </div>
  );
}

const TABS_WITH_EXTRAS: TabsHorizontalTab[] = [
  { id: "overview", label: "Overview", icon: <ArrowLeftIcon size={16} /> },
  { id: "configuration", label: "Configuration", badge: "New" },
  { id: "monitoring", label: "Monitoring" },
  { id: "activity", label: "Activity log" },
  { id: "access", label: "Access control", disabled: true },
  { id: "tags", label: "Tags" },
];

function TabsHorizontalSection() {
  const [largeSelected, setLargeSelected] = useState("overview");
  const [smallSelected, setSmallSelected] = useState("overview");
  const [overflowSelected, setOverflowSelected] = useState("overview");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, padding: 12, border: "1px solid #E5E5EA" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span className="type-body-regular">Large — icon, badge, and disabled tab:</span>
        <TabsHorizontal
          size="large"
          tabs={TABS_WITH_EXTRAS}
          selectedTabId={largeSelected}
          onSelectTab={setLargeSelected}
          aria-label="Large tabs example"
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span className="type-body-regular">Small:</span>
        <TabsHorizontal
          size="small"
          tabs={TABS_WITH_EXTRAS}
          selectedTabId={smallSelected}
          onSelectTab={setSmallSelected}
          aria-label="Small tabs example"
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span className="type-body-regular">
          Collapsible: container is too narrow for every tab, so trailing tabs move into the "..."
          overflow menu (selected: {overflowSelected}):
        </span>
        <div style={{ width: 320 }}>
          <TabsHorizontal
            size="large"
            selectedTabId={overflowSelected}
            onSelectTab={setOverflowSelected}
            aria-label="Collapsible tabs example"
          />
        </div>
      </div>
    </div>
  );
}

interface InstanceRow extends TableRowData {
  name: string;
  status: "running" | "stopped" | "error";
  plan: string;
  region: string;
  tags: string[];
}

const STATUS_COLOR: Record<InstanceRow["status"], string> = {
  running: "#138246",
  stopped: "#696970",
  error: "#B82329",
};

const STATUS_LABEL: Record<InstanceRow["status"], string> = {
  running: "Running",
  stopped: "Stopped",
  error: "Error",
};

const INSTANCE_ROWS: InstanceRow[] = [
  { id: "1", name: "web-server-01", status: "running", plan: "Dedicated 4GB", region: "us-east", tags: ["prod", "web"] },
  { id: "2", name: "web-server-02", status: "running", plan: "Dedicated 4GB", region: "us-east", tags: ["prod", "web"] },
  { id: "3", name: "db-primary", status: "running", plan: "High Memory 16GB", region: "eu-west", tags: ["prod", "db"] },
  { id: "4", name: "db-replica", status: "stopped", plan: "High Memory 16GB", region: "eu-west", tags: ["prod", "db", "replica"] },
  { id: "5", name: "batch-worker-01", status: "error", plan: "Shared 2GB", region: "ap-south", tags: ["batch"] },
];

const INSTANCE_COLUMNS: TableColumn<InstanceRow>[] = [
  {
    key: "name",
    header: "Name",
    sortable: true,
    cellType: "link",
    accessor: (row) => ({ label: row.name, href: "#" }),
  },
  {
    key: "status",
    header: "Status",
    cellType: "iconText",
    accessor: (row) => ({
      label: STATUS_LABEL[row.status],
      icon: <DotIcon size={20} style={{ color: STATUS_COLOR[row.status] }} />,
    }),
  },
  {
    key: "plan",
    header: "Plan",
    cellType: "badge",
    accessor: (row) => ({ label: row.plan, type: "subtle", color: "ultramarine" }),
  },
  { key: "region", header: "Region", sortable: true, cellType: "text", accessor: (row) => row.region },
  {
    key: "tags",
    header: "Tags",
    cellType: "custom",
    render: (row) => (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {row.tags.map((tag) => (
          <Badge key={tag} type="subtle" color="neutral" label={tag} />
        ))}
      </div>
    ),
  },
  {
    key: "actions",
    cellType: "actionMenu",
    actions: [
      { label: "Edit", onClick: (row) => alert(`Edit ${row.name}`) },
      { label: "Restart", onClick: (row) => alert(`Restart ${row.name}`) },
      { label: "Delete", onClick: (row) => alert(`Delete ${row.name}`) },
    ],
  },
];

const COMPACT_COLUMNS: TableColumn<InstanceRow>[] = [
  { key: "name", header: "Name", cellType: "text", accessor: (row) => row.name },
  { key: "region", header: "Region", cellType: "text", accessor: (row) => row.region },
  {
    key: "quick-actions",
    header: "Actions",
    cellType: "actionIcons",
    actions: [
      { label: "Edit", icon: <EditIcon size={20} />, onClick: (row) => alert(`Edit ${row.name}`) },
      { label: "Download", icon: <DownloadIcon size={20} />, onClick: (row) => alert(`Download ${row.name}`) },
      {
        label: "Delete",
        icon: <DeleteIcon size={20} />,
        disabled: (row) => row.status === "running",
        onClick: (row) => alert(`Delete ${row.name}`),
      },
    ],
  },
];

// Last row's `region` is intentionally blank — demonstrates the per-cell empty state (Figma's
// "Empty state" cell type is a sub-variant of "Text only", not a whole-table state).
const ROWS_WITH_MISSING_DATA: InstanceRow[] = [
  ...INSTANCE_ROWS,
  { id: "6", name: "web-server-03", status: "stopped", plan: "Dedicated 4GB", region: "", tags: [] },
];

function TableFullFeaturedSection() {
  const [selectedIds, setSelectedIds] = useState<string[]>(["1"]);
  const [expandedIds, setExpandedIds] = useState<string[]>(["3"]);
  const [sortColumnKey, setSortColumnKey] = useState<string | undefined>("name");
  const [sortDirection, setSortDirection] = useState<TableSortDirection | undefined>("asc");

  const sortedRows = [...INSTANCE_ROWS].sort((a, b) => {
    if (!sortColumnKey) return 0;
    const dir = sortDirection === "desc" ? -1 : 1;
    const av = String(a[sortColumnKey as keyof InstanceRow]);
    const bv = String(b[sortColumnKey as keyof InstanceRow]);
    return av.localeCompare(bv) * dir;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, padding: 12, border: "1px solid #E5E5EA" }}>
      <span className="type-body-regular">
        Sortable (client-sorts `sortedRows` from the `onSortChange` callback — Table itself never
        reorders data), selectable, expandable. No zebra here — striping is a UX restriction on
        expandable tables, `Table` forces it off (with a dev console warning) whenever both are set:
      </span>
      <Table
        columns={INSTANCE_COLUMNS}
        rows={sortedRows}
        selectable
        selectedRowIds={selectedIds}
        onSelectedRowIdsChange={setSelectedIds}
        expandable
        expandedRowIds={expandedIds}
        onExpandedRowIdsChange={setExpandedIds}
        sortColumnKey={sortColumnKey}
        sortDirection={sortDirection}
        onSortChange={(key, direction) => {
          setSortColumnKey(key);
          setSortDirection(direction);
        }}
        renderExpandedContent={(row) => (
          <p className="type-body-regular" style={{ margin: 0 }}>
            Expanded details for {row.name}: {row.tags.join(", ")} — this content is fully
            consumer-composed via `renderExpandedContent`.
          </p>
        )}
        aria-label="Instances table"
      />
      <span className="type-body-regular">
        Selected: {selectedIds.join(", ") || "none"} · Expanded: {expandedIds.join(", ") || "none"}
      </span>
    </div>
  );
}

function TableCompactSection() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, padding: 12, border: "1px solid #E5E5EA" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span className="type-body-regular">
          Outlined header, zebra-striped, bare action-icon buttons (Delete disabled while running).
          The "Actions" column carries a real text label but still hugs its content instead of
          stretching — `actionIcons`/`actionMenu` columns never compete for row width, labeled or not:
        </span>
        <Table columns={COMPACT_COLUMNS} rows={INSTANCE_ROWS} headerVariant="outlined" zebra aria-label="Compact instances table" />
      </div>

      <TablePaginationDemo />

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span className="type-body-regular">Bare usage — no props, default dataset:</span>
        <Table aria-label="Default table example" />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span className="type-body-regular">
          Per-cell empty state (last row's Region is blank) — not a whole-table empty state, which
          is a separate, not-yet-designed feature:
        </span>
        <Table columns={COMPACT_COLUMNS} rows={ROWS_WITH_MISSING_DATA} aria-label="Table with missing cell data" />
      </div>
    </div>
  );
}

interface VolumeRow extends TableRowData {
  name: string;
  size: string;
}

const VOLUMES_BY_INSTANCE: Record<string, VolumeRow[]> = {
  "1": [
    { id: "v1", name: "boot-disk", size: "25 GB" },
    { id: "v2", name: "data-disk", size: "100 GB" },
  ],
  "3": [{ id: "v3", name: "boot-disk", size: "50 GB" }],
};

const VOLUME_COLUMNS: TableColumn<VolumeRow>[] = [
  { key: "name", header: "Volume", cellType: "text", accessor: (row) => row.name },
  { key: "size", header: "Size", cellType: "text", accessor: (row) => row.size },
];

function TableNestedSection() {
  const [expandedIds, setExpandedIds] = useState<string[]>(["1"]);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, padding: 12, border: "1px solid #E5E5EA" }}>
      <span className="type-body-regular">
        An expanded row rendering a second `Table` via `renderExpandedContent` — nesting is just
        ordinary composition, `Table` has no special-cased "nested" mode. Per design decision, a
        nested table always keeps the default filled (grey) header and passes `bordered={false}` —
        it sits inside the outer expanded row's own border, so it shouldn't paint a second outline:
      </span>
      <Table
        columns={INSTANCE_COLUMNS}
        rows={INSTANCE_ROWS}
        expandable
        expandedRowIds={expandedIds}
        onExpandedRowIdsChange={setExpandedIds}
        renderExpandedContent={(row) => {
          const volumes = VOLUMES_BY_INSTANCE[row.id];
          return volumes ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%" }}>
              <span className="type-label-semibold-xs">Volumes</span>
              <Table columns={VOLUME_COLUMNS} rows={volumes} bordered={false} aria-label={`${row.name} volumes`} />
            </div>
          ) : (
            <p className="type-body-regular" style={{ margin: 0 }}>
              No volumes attached.
            </p>
          );
        }}
        aria-label="Nested table example"
      />
    </div>
  );
}

interface ShowcaseRow extends TableRowData {
  name: string;
}

const SHOWCASE_ROWS: ShowcaseRow[] = [{ id: "1", name: "Row 1" }];

// One column per cell type Figma's `core_cells-table` breakdown demonstrates. "Checkbox with icon &
// text" / "Radio with icon & text" / "Button" compose the real Checkbox/RadioButton/Button
// components via cellType="custom" rather than a dedicated cell type each — see Table.tsx's header
// comment for why. "Switcher [not coded]" (node 47:5291) is a small, label-less, on `Switch`
// composed the same way. "Select [not coded]" is still not shown. "[Don't use] Checkbox &
// text" is Figma's own explicit "don't use" variant and is also deliberately excluded. The first
// column ("Text only") doubles as the "Expandable text" demo via the table's own `expandable` prop
// below — Figma's expand caret is part of that cell's content, not a separate column.
const CELL_TYPE_COLUMNS: TableColumn<ShowcaseRow>[] = [
  { key: "text", header: "Text only", cellType: "text", accessor: () => "Text" },
  { key: "link", header: "Link", cellType: "link", accessor: () => ({ label: "Link", href: "#" }) },
  {
    key: "textIcon",
    header: "Text & icon",
    cellType: "iconText",
    accessor: () => ({ label: "Text", icon: <StatusAlertIcon size={20} /> }),
  },
  {
    key: "status",
    header: "Status",
    cellType: "iconText",
    accessor: () => ({ label: "Success", icon: <DotIcon size={20} style={{ color: "#138246" }} /> }),
  },
  { key: "badge", header: "Badge", cellType: "badge", accessor: () => ({ label: "Badge" }) },
  {
    key: "checkboxIconText",
    header: "Checkbox with icon & text",
    cellType: "custom",
    render: () => (
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <Checkbox size="small" aria-label="Option" />
        <CaretIcon size={20} />
        <span className="type-body-regular">Text</span>
      </div>
    ),
  },
  {
    key: "radioIconText",
    header: "Radio with icon & text",
    cellType: "custom",
    render: () => (
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <RadioButton size="small" name="cell-type-showcase-radio" aria-label="Option" />
        <CaretIcon size={20} />
        <span className="type-body-regular">Text</span>
      </div>
    ),
  },
  {
    key: "button",
    header: "Button",
    cellType: "custom",
    render: () => (
      <Button variant="secondary" size="small">
        Button
      </Button>
    ),
  },
  {
    key: "switch",
    header: "Switch",
    cellType: "custom",
    render: () => <Switch size="small" aria-label="Enabled" defaultChecked />,
  },
  {
    key: "actionIcons",
    header: "Action icons",
    cellType: "actionIcons",
    actions: [
      { label: "Edit", icon: <EditIcon size={20} />, onClick: () => {} },
      { label: "Download", icon: <DownloadIcon size={20} />, onClick: () => {} },
      { label: "Delete", icon: <DeleteIcon size={20} />, onClick: () => {} },
    ],
  },
  {
    key: "actionMenu",
    cellType: "actionMenu",
    actions: [
      { label: "Edit", onClick: () => {} },
      { label: "Delete", onClick: () => {} },
    ],
  },
];

function TableCellTypesSection() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, padding: 12, border: "1px solid #E5E5EA" }}>
      <span className="type-body-regular">
        One example of every cell type Figma's breakdown demonstrates (see the code comment above
        for what's deliberately excluded and why):
      </span>
      <Table
        columns={CELL_TYPE_COLUMNS}
        rows={SHOWCASE_ROWS}
        expandable
        defaultExpandedRowIds={["1"]}
        renderExpandedContent={() => (
          <p className="type-body-regular" style={{ margin: 0 }}>
            Expanded content for the "Expandable text" cell type — the row-level expand affordance
            from `expandable` lands on the first column's cell.
          </p>
        )}
        aria-label="Table cell types showcase"
      />
    </div>
  );
}

const HEADER_VARIATION_NAME_COLUMN: TableColumn<ShowcaseRow>[] = [
  { key: "name", header: "Name", sortable: true, infoIcon: true, infoText: "More information", cellType: "text", accessor: (row) => row.name },
];

const HEADER_VARIATION_ACTIONS_COLUMN: TableColumn<ShowcaseRow>[] = [
  { key: "actions", cellType: "actionMenu", actions: [{ label: "Edit", onClick: () => {} }] },
];

const HEADER_VARIATION_SELECTABLE_COLUMN: TableColumn<ShowcaseRow>[] = [
  { key: "name", header: "Name", cellType: "text", accessor: (row) => row.name },
];

function TableHeaderVariationsSection() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: 12, border: "1px solid #E5E5EA" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 260 }}>
        <span className="type-body-regular">Filled, sortable, info icon:</span>
        <Table columns={HEADER_VARIATION_NAME_COLUMN} rows={SHOWCASE_ROWS} headerVariant="filled" aria-label="Filled header example" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 260 }}>
        <span className="type-body-regular">Outlined, sortable, info icon:</span>
        <Table columns={HEADER_VARIATION_NAME_COLUMN} rows={SHOWCASE_ROWS} headerVariant="outlined" aria-label="Outlined header example" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 160 }}>
        <span className="type-body-regular">Filled, icon-only:</span>
        <Table columns={HEADER_VARIATION_ACTIONS_COLUMN} rows={SHOWCASE_ROWS} headerVariant="filled" aria-label="Filled icon-only header example" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 160 }}>
        <span className="type-body-regular">Outlined, icon-only:</span>
        <Table columns={HEADER_VARIATION_ACTIONS_COLUMN} rows={SHOWCASE_ROWS} headerVariant="outlined" aria-label="Outlined icon-only header example" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 260 }}>
        <span className="type-body-regular">Select-all checkbox in header:</span>
        <Table columns={HEADER_VARIATION_SELECTABLE_COLUMN} rows={SHOWCASE_ROWS} selectable aria-label="Selectable header example" />
      </div>
    </div>
  );
}

function TablePaginationDemo() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const all = Array.from({ length: 35 }, (_, i) => ({ ...INSTANCE_ROWS[i % INSTANCE_ROWS.length], id: `p-${i}`, name: `${INSTANCE_ROWS[i % INSTANCE_ROWS.length].name}-${i + 1}` }));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <span className="type-body-regular">
        With pagination — passed via the `pagination` slot, so it is the table's last row inside the same
        border (no gap, one shared line under the last data row):
      </span>
      <Table
        columns={COMPACT_COLUMNS}
        rows={all.slice((page - 1) * size, page * size)}
        aria-label="Paginated instances table"
        pagination={
          <Pagination
            length={all.length}
            pageIndex={page}
            onPageChange={setPage}
            pageSize={size}
            onPageSizeChange={(s, p) => { setSize(s); setPage(p); }}
          />
        }
      />
    </div>
  );
}

function TableTabContent() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <PreviewSection title="Cell types">
        <TableCellTypesSection />
      </PreviewSection>
      <PreviewSection title="Header variations">
        <TableHeaderVariationsSection />
      </PreviewSection>
      <PreviewSection title="Nested table">
        <TableNestedSection />
      </PreviewSection>
      <PreviewSection title="Sortable, selectable, expandable">
        <TableFullFeaturedSection />
      </PreviewSection>
      <PreviewSection title="Compact, zebra, bare usage, per-cell empty state">
        <TableCompactSection />
      </PreviewSection>
    </div>
  );
}

const BUTTON_VARIANTS: ButtonVariant[] = ["primary", "secondary", "link", "danger"];

function ButtonVariantRow({ variant }: { variant: ButtonVariant }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <p className="type-body-regular" style={{ margin: 0, textTransform: "capitalize" }}>
        {variant}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <Button variant={variant} size="large">
          Button
        </Button>
        <Button variant={variant} size="large" startIcon={<PlusIcon />}>
          Button
        </Button>
        <Button variant={variant} size="large" loading>
          Button
        </Button>
        <Button variant={variant} size="large" disabled>
          Button
        </Button>
        <Button variant={variant} size="small">
          Button
        </Button>
        <Button variant={variant} size="small" startIcon={<PlusIcon />}>
          Button
        </Button>
        <Button variant={variant} size="small" loading>
          Button
        </Button>
        <Button variant={variant} size="small" disabled>
          Button
        </Button>
      </div>
    </div>
  );
}

function TabButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="type-label-semibold-s"
      style={{
        padding: "8px 16px",
        border: "none",
        borderRadius: 4,
        cursor: "pointer",
        background: active ? "#232326" : "transparent",
        color: active ? "#FFFFFF" : "#232326",
      }}
    >
      {label}
    </button>
  );
}

// Each size demos a different footer composition on purpose — the footer is a plain `footer?`
// slot, not a fixed 3-button schema, so which buttons appear (and whether a Link button is even
// present) is a per-drawer designer decision, not something the component enforces.
const DRAWER_DEMOS: { size: DrawerSize; label: string; footer: "all-three" | "no-link" | "single" }[] = [
  { size: "default", label: "Default (480px)", footer: "all-three" },
  { size: "small", label: "Small (300px)", footer: "no-link" },
  { size: "flexible", label: "Flexible (min 300px)", footer: "single" },
];

function DrawerLongContent() {
  return (
    <>
      {Array.from({ length: 20 }).map((_, i) => (
        <p key={i} className="type-body-regular" style={{ margin: 0 }}>
          Content block {i + 1}. This paragraph exists only to give the drawer enough content
          height to overflow the panel, so the two footer-button placements below can be compared.
        </p>
      ))}
    </>
  );
}

function NotificationBannerSection() {
  const types: NotificationBannerType[] = ["info", "warning", "success", "error", "secondary"];
  const [dismissed, setDismissed] = useState<Set<NotificationBannerType>>(new Set());
  const visible = types.filter((t) => !dismissed.has(t));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 605 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {types.map((t) => (
          <NotificationBanner key={t} type={t} dismissible={false}>
            The record is available for all users on all reports.
          </NotificationBanner>
        ))}
      </div>
      <h3 className="type-label-bold-s">With action + dismiss (controlled)</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {visible.map((t) => (
          <NotificationBanner
            key={t}
            type={t}
            onDismiss={() => setDismissed((prev) => new Set(prev).add(t))}
            action={<Button variant="link">Take an action</Button>}
          >
            The record is available for all users on all reports.
          </NotificationBanner>
        ))}
        {visible.length === 0 && (
          <Button variant="secondary" onClick={() => setDismissed(new Set())}>Restore banners</Button>
        )}
      </div>
      <h3 className="type-label-bold-s">Long text wraps</h3>
      <NotificationBanner type="warning" action={<Button variant="link">Take an action</Button>}>
        Your account has reached 90% of its monthly transfer quota. Additional usage is billed at the standard overage rate until the quota resets at the start of the next billing period.
      </NotificationBanner>
    </div>
  );
}

function ToastSection() {
  const types: ToastType[] = ["info", "warning", "error", "success"];
  const [openType, setOpenType] = useState<ToastType | null>(null);
  const [noTimerOpen, setNoTimerOpen] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p className="type-body-regular" style={{ margin: 0 }}>
        Toasts are fixed to the bottom-right of the viewport and auto-dismiss after 5 seconds. Click × to dismiss early.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {types.map((t) => (
          <Button key={t} variant="secondary" onClick={() => setOpenType(t)}>
            Show {t} toast
          </Button>
        ))}
        <Button variant="secondary" onClick={() => setNoTimerOpen(true)}>
          Show toast (duration=0, × only)
        </Button>
      </div>
      {types.map((t) => (
        <Toast key={t} type={t} open={openType === t} onClose={() => setOpenType((cur) => (cur === t ? null : cur))}>
          {t === "error"
            ? "The record is unavailable for all users."
            : t === "warning"
              ? "The record is temporary unavailable."
              : "The record is available for all users."}
        </Toast>
      ))}
      <Toast open={noTimerOpen} duration={0} onClose={() => setNoTimerOpen(false)}>
        This toast stays until you click ×.
      </Toast>
    </div>
  );
}

function TooltipSection() {
  const placements: TooltipPlacement[] = ["top", "bottom", "left", "right"];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <p className="type-body-regular" style={{ margin: 0 }}>
        Hover or Tab to a trigger to show its tooltip; Esc dismisses it. A tooltip flips to the opposite side when the preferred side does not fit the viewport.
      </p>
      <div style={{ display: "flex", gap: 80, flexWrap: "wrap", padding: "48px 96px", border: "1px solid #E5E5EA", justifyContent: "center" }}>
        {placements.map((p) => (
          <Tooltip key={p} content="Tooltip" placement={p}>
            <Button variant="secondary">{p}</Button>
          </Tooltip>
        ))}
        <Tooltip content="Tooltip" arrow={false}>
          <Button variant="secondary">no arrow</Button>
        </Tooltip>
        <Tooltip content="Tooltip" disabled>
          <Button variant="secondary">disabled</Button>
        </Tooltip>
      </div>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap", padding: 24, border: "1px solid #E5E5EA", alignItems: "center" }}>
        <Tooltip content="Longer help text wraps once it reaches the 240px maximum width of the bubble." placement="right">
          <Button variant="secondary">long text</Button>
        </Tooltip>
        <Tooltip content="More information" placement="bottom">
          <button type="button" aria-label="More information" style={{ display: "inline-flex", border: 0, background: "none", padding: 0, cursor: "pointer", color: "#696970" }}>
            <InfoIcon />
          </button>
        </Tooltip>
        <Tooltip content="Flips below when there is no room above" placement="top">
          <Button variant="link">top (flips when no room)</Button>
        </Tooltip>
      </div>
    </div>
  );
}

function ModalSection() {
  const [basicOpen, setBasicOpen] = useState(false);
  const [iconOpen, setIconOpen] = useState(false);
  const [noFooterOpen, setNoFooterOpen] = useState(false);
  const [noOverlayClickOpen, setNoOverlayClickOpen] = useState(false);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <Button variant="secondary" onClick={() => setBasicOpen(true)}>Open basic modal</Button>
      <Button variant="secondary" onClick={() => setIconOpen(true)}>Open with icon + long title</Button>
      <Button variant="secondary" onClick={() => setNoFooterOpen(true)}>Open without actions</Button>
      <Button variant="secondary" onClick={() => setNoOverlayClickOpen(true)}>Open (overlay click disabled)</Button>

      <Modal
        open={basicOpen}
        onClose={() => setBasicOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setBasicOpen(false)}>Secondary action</Button>
            <Button variant="primary" onClick={() => setBasicOpen(false)}>Primary action</Button>
          </>
        }
      >
        Are you sure you want to do this? I mean, are you really quite certain? Because I’ll be honest, you can’t really undo this.
      </Modal>
      <Modal
        open={iconOpen}
        onClose={() => setIconOpen(false)}
        icon={<HelpCircleIcon />}
        title="A considerably longer modal title that has to wrap onto a second line"
        footer={<Button variant="primary" onClick={() => setIconOpen(false)}>Got it</Button>}
      >
        Optional leading icon, wrapping title and a single action.
      </Modal>
      <Modal open={noFooterOpen} onClose={() => setNoFooterOpen(false)} title="No actions">
        Close with the ✕, Esc or by clicking the overlay.
      </Modal>
      <Modal
        open={noOverlayClickOpen}
        onClose={() => setNoOverlayClickOpen(false)}
        closeOnOverlayClick={false}
        title="Overlay click disabled"
        footer={<Button variant="primary" onClick={() => setNoOverlayClickOpen(false)}>Done</Button>}
      >
        Clicking the backdrop does nothing here; Esc and ✕ still close.
      </Modal>
    </div>
  );
}

function DrawerSection() {
  const [openSize, setOpenSize] = useState<DrawerSize | null>(null);
  const [noFooterOpen, setNoFooterOpen] = useState(false);
  const [stickyFooterOpen, setStickyFooterOpen] = useState(false);
  const [inlineFooterOpen, setInlineFooterOpen] = useState(false);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      {DRAWER_DEMOS.map(({ size, label }) => (
        <Button key={size} variant="secondary" onClick={() => setOpenSize(size)}>
          Open {label}
        </Button>
      ))}
      <Button variant="secondary" onClick={() => setNoFooterOpen(true)}>
        Open without footer/icon
      </Button>
      <Button variant="secondary" onClick={() => setStickyFooterOpen(true)}>
        Open long content — sticky footer
      </Button>
      <Button variant="secondary" onClick={() => setInlineFooterOpen(true)}>
        Open long content — buttons after content
      </Button>

      {DRAWER_DEMOS.map(({ size, label, footer }) => (
        <Drawer
          key={size}
          open={openSize === size}
          onClose={() => setOpenSize(null)}
          size={size}
          title="Header title"
          icon={<HelpCircleIcon size={24} />}
          footer={
            footer === "all-three" ? (
              <>
                <Button variant="link" onClick={() => setOpenSize(null)}>
                  Button
                </Button>
                <Button variant="secondary" onClick={() => setOpenSize(null)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={() => setOpenSize(null)}>
                  Apply
                </Button>
              </>
            ) : footer === "no-link" ? (
              <>
                <Button variant="secondary" onClick={() => setOpenSize(null)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={() => setOpenSize(null)}>
                  Apply
                </Button>
              </>
            ) : (
              <Button variant="primary" onClick={() => setOpenSize(null)}>
                Done
              </Button>
            )
          }
        >
          <p className="type-body-regular" style={{ margin: 0 }}>
            {label} drawer content goes here. This slot is fully consumer-composed — the drawer only
            owns the header, optional footer, and scroll behavior around it. The footer buttons
            shown here are just one example composition — how many buttons, and whether a Link
            button is included at all, is a per-drawer design decision, not something this
            component enforces.
          </p>
        </Drawer>
      ))}

      <Drawer open={noFooterOpen} onClose={() => setNoFooterOpen(false)} title="Header title">
        <p className="type-body-regular" style={{ margin: 0 }}>
          A drawer with no leading icon and no footer — both are optional.
        </p>
      </Drawer>

      {/* Sticky footer: buttons passed via `footer` sit outside the scrollable area and stay
          pinned to the bottom of the drawer regardless of scroll position. */}
      <Drawer
        open={stickyFooterOpen}
        onClose={() => setStickyFooterOpen(false)}
        title="Sticky footer"
        footer={
          <>
            <Button variant="secondary" onClick={() => setStickyFooterOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setStickyFooterOpen(false)}>
              Apply
            </Button>
          </>
        }
      >
        <DrawerLongContent />
      </Drawer>

      {/* Buttons after content: no `footer` prop at all — Cancel/Apply are just the last
          elements of `children`, so they scroll away with the rest of the content instead of
          staying pinned. Both placements are valid; which one to use is a design decision the
          `footer` slot doesn't force either way. */}
      <Drawer open={inlineFooterOpen} onClose={() => setInlineFooterOpen(false)} title="Buttons after content">
        <DrawerLongContent />
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
          <Button variant="secondary" onClick={() => setInlineFooterOpen(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => setInlineFooterOpen(false)}>
            Apply
          </Button>
        </div>
      </Drawer>
    </div>
  );
}

export default function App() {
  const frameParam = new URLSearchParams(window.location.search).get("frame");
  if (frameParam === "template") {
    const variant = new URLSearchParams(window.location.search).get("variant") === "short" ? "short" : "long";
    return <TemplateFrame variant={variant} />;
  }

  return <PreviewHarness />;
}

function PreviewHarness() {
  const [activeTab, setActiveTab] = useState<"components" | "table" | "templates">("components");
  const [selectedPageId, setSelectedPageId] = useState("linodes");
  const [expandedPinned, setExpandedPinned] = useState(true);
  const [collapsedPinned, setCollapsedPinned] = useState(true);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 32, padding: 16 }}>
      <div style={{ display: "flex", gap: 8, borderBottom: "1px solid #E5E5EA", paddingBottom: 8 }}>
        <TabButton label="Components" active={activeTab === "components"} onClick={() => setActiveTab("components")} />
        <TabButton label="Component: Table" active={activeTab === "table"} onClick={() => setActiveTab("table")} />
        <TabButton label="Templates" active={activeTab === "templates"} onClick={() => setActiveTab("templates")} />
      </div>

      {activeTab === "components" && (
        <>
          <PreviewSection title="Icons">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, padding: 12, border: "1px solid #E5E5EA" }}>
              {ALL_ICONS.map((Icon, i) => (
                <Icon key={i} />
              ))}
            </div>
          </PreviewSection>

          <PreviewSection title="Button">
            <div style={{ display: "flex", flexDirection: "column", gap: 20, padding: 12, border: "1px solid #E5E5EA" }}>
              {BUTTON_VARIANTS.map((variant) => (
                <ButtonVariantRow key={variant} variant={variant} />
              ))}
            </div>
          </PreviewSection>

          <PreviewSection title="Container">
            <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: 12, border: "1px solid #E5E5EA" }}>
              <Container>
                <p className="type-body-regular" style={{ margin: 0 }}>
                  A Container always spans the full width of its parent — it never sizes to its
                  content's width, only its height.
                </p>
              </Container>
              <Container>
                <p className="type-heading-xs" style={{ margin: "0 0 8px" }}>
                  Longer content
                </p>
                <p className="type-body-regular" style={{ margin: 0 }}>
                  This paragraph is here to show the container growing to fit taller content while
                  keeping its 24px horizontal / 16px vertical padding and full-width sizing.
                </p>
              </Container>
            </div>
          </PreviewSection>

          <PreviewSection title="Content Panel">
            <ContentPanelDemos />
          </PreviewSection>

          <PreviewSection title="Pagination">
            <PaginationDemos />
          </PreviewSection>

          <PreviewSection title="Text Field">
            <TextFieldSection />
          </PreviewSection>

          <PreviewSection title="Numeric Spinner">
            <NumericSpinnerSection />
          </PreviewSection>

          <PreviewSection title="Text Area">
            <TextAreaSection />
          </PreviewSection>

          <PreviewSection title="Tag">
            <TagSection />
          </PreviewSection>

          <PreviewSection title="Tag Input">
            <TagInputSection />
          </PreviewSection>

          <PreviewSection title="Select">
            <SelectSection />
          </PreviewSection>

          <PreviewSection title="Time Picker">
            <TimePickerSection />
          </PreviewSection>

          <PreviewSection title="Zero Error State">
            <ZeroErrorStateSection />
          </PreviewSection>

          <PreviewSection title="Calendar">
            <CalendarSection />
          </PreviewSection>
          <PreviewSection title="Date Picker">
            <DatePickerSection />
          </PreviewSection>

          <PreviewSection title="Search">
            <SearchSection />
          </PreviewSection>

          <PreviewSection title="Checkbox">
            <CheckboxSection />
          </PreviewSection>

          <PreviewSection title="Radio Button">
            <RadioButtonSection />
          </PreviewSection>

          <PreviewSection title="Progress Bar">
            <ProgressBarSection />
          </PreviewSection>

          <PreviewSection title="Switch">
            <SwitchSection />
          </PreviewSection>

          <PreviewSection title="Badge">
            <BadgeSection />
          </PreviewSection>

          <PreviewSection title="Breadcrumbs">
            <BreadcrumbsSection />
          </PreviewSection>

          <PreviewSection title="Tabs Horizontal">
            <TabsHorizontalSection />
          </PreviewSection>

          <PreviewSection title="Drawer">
            <DrawerSection />
          </PreviewSection>

          <PreviewSection title="Modal">
            <ModalSection />
          </PreviewSection>

          <PreviewSection title="Notification Banner">
            <NotificationBannerSection />
          </PreviewSection>

          <PreviewSection title="Toast">
            <ToastSection />
          </PreviewSection>

          <PreviewSection title="Tooltip">
            <TooltipSection />
          </PreviewSection>

          <PreviewSection title="System Badge">
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <SystemBadge type="new" />
              <SystemBadge type="beta" />
            </div>
          </PreviewSection>

          <PreviewSection title="Global Header">
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <GlobalHeader />
              <GlobalHeader isAuthenticated={false} showSearch={false} notificationCount={12} />
            </div>
          </PreviewSection>

          <PreviewSection title="Side Navigation">
            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ height: 900 }}>
                <SideNavigation
                  selectedPageId={selectedPageId}
                  onSelectPage={setSelectedPageId}
                  pinned={expandedPinned}
                  pinnedExpanded={true}
                  onPinToggle={setExpandedPinned}
                />
              </div>
              <div style={{ height: 900 }}>
                <SideNavigation
                  selectedPageId={selectedPageId}
                  onSelectPage={setSelectedPageId}
                  pinned={collapsedPinned}
                  pinnedExpanded={false}
                  onPinToggle={setCollapsedPinned}
                />
              </div>
            </div>
          </PreviewSection>

          <PreviewSection title="Global Footer">
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <GlobalFooter />
              <GlobalFooter
                links={[
                  { id: "docs", label: "Documentation", href: "#" },
                  { id: "status", label: "Status", href: "#" },
                  { id: "support", label: "Support", href: "#", target: "_blank" },
                ]}
                copyrightText="© 2026 Example Corp. All Rights Reserved"
              />
            </div>
          </PreviewSection>
        </>
      )}

      {activeTab === "table" && <TableTabContent />}

      {activeTab === "templates" && (
        <PreviewSection title="Page Template">
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            <ResizableTemplatePreview title="Full Page (Desktop, resizable)" variant="long" />
            <BreakpointPreview title="Tablet" width={768} height={800} variant="short" />
            <BreakpointPreview title="Mobile" width={375} height={800} variant="short" />
          </div>
        </PreviewSection>
      )}
    </div>
  );
}
