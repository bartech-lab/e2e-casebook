import { useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Board } from '../board/Board.tsx';
import { CardEditor } from '../board/CardEditor.tsx';
import { fetchSandbox } from '../chat/api.ts';
import { ChatRoom } from '../chat/ChatRoom.tsx';
import { Account } from '../account/Account.tsx';
import { Mail } from '../account/Mail.tsx';
import { Activity } from '../activity/Activity.tsx';
import { Deals } from '../deals/Deals.tsx';
import { Exports } from '../exports/Exports.tsx';
import { GiftCards } from '../gifts/GiftCards.tsx';
import { Notes } from '../notes/Notes.tsx';
import { Budget } from '../budget/Budget.tsx';
import { Plan } from '../plan/Plan.tsx';
import { Playlist } from '../playlist/Playlist.tsx';
import { TopUp } from '../topup/TopUp.tsx';
import { Draft } from '../draft/Draft.tsx';
import { Calendar } from '../calendar/Calendar.tsx';
import { Contacts } from '../contacts/Contacts.tsx';
import { Stores } from '../stores/Stores.tsx';
import { Quote } from '../quote/Quote.tsx';
import { Booking, type BookingStep } from '../booking/Booking.tsx';
import { Feed } from '../feed/Feed.tsx';
import { Checklist } from '../checklist/Checklist.tsx';
import { Vault } from '../vault/Vault.tsx';
import { BasketPage } from '../basket/Basket.tsx';
import { Support } from '../support/Support.tsx';
import { Receipt } from '../receipt/Receipt.tsx';
import { Signup } from '../signup/Signup.tsx';
import { Bio } from '../bio/Bio.tsx';
import { Search } from '../search/Search.tsx';
import { Invoices } from '../invoices/Invoices.tsx';
import { PriceFilter } from '../prices/PriceFilter.tsx';
import { Reminders } from '../reminders/Reminders.tsx';
import { Address } from '../address/Address.tsx';
import { Feedback } from '../feedback/Feedback.tsx';
import { Share } from '../share/Share.tsx';
import { Updates } from '../updates/Updates.tsx';
import { Settings } from '../settings/Settings.tsx';
import { Reviews } from '../shop/Reviews.tsx';
import { Shop } from '../shop/Shop.tsx';
import { Split } from '../shop/Split.tsx';
import { HttpError } from '../http.ts';
import { Link } from '../router.tsx';
import { PAGES } from './pages.ts';
import { SandboxNav } from './SandboxNav.tsx';
import { Inbox } from '../inbox/Inbox.tsx';
import { Orders } from '../orders/Orders.tsx';
import { Files } from '../files/Files.tsx';
import { Tasks } from '../tasks/Tasks.tsx';
import { Itinerary } from '../itinerary/Itinerary.tsx';
import { Verify } from '../verify/Verify.tsx';
import { Summary } from '../summary/Summary.tsx';
import { Shipping } from '../shipping/Shipping.tsx';
import { Gallery } from '../gallery/Gallery.tsx';
import { Holiday } from '../holiday/Holiday.tsx';
import { StaySignedIn } from '../account-signin/StaySignedIn.tsx';
import { Podcast } from '../podcast/Podcast.tsx';
import { SiteMenu } from '../site-menu/SiteMenu.tsx';
import { IdleSession } from '../idle-session/IdleSession.tsx';
import { Team } from '../team/Team.tsx';
import { Meetings } from '../meetings/Meetings.tsx';
import { Directory } from '../directory/Directory.tsx';
import { ConfirmEmail } from '../confirm-email/ConfirmEmail.tsx';
import { Plurals } from '../plurals/Plurals.tsx';
import { Passkeys } from '../passkeys/Passkeys.tsx';
import { Delivery } from '../delivery/Delivery.tsx';
import { Import } from '../import/Import.tsx';
import { Packing } from '../packing/Packing.tsx';
import { Help } from '../help/Help.tsx';
import { Review } from '../review/Review.tsx';
import { Report } from '../report/Report.tsx';
import { UploadPage } from '../upload/Upload.tsx';
import { Ticket } from '../ticket/Ticket.tsx';
import { Timesheet } from '../timesheet/Timesheet.tsx';
import { Embed } from '../embed/Embed.tsx';
import { Country } from '../country/Country.tsx';
import { Appearance } from '../appearance/Appearance.tsx';
import { StatementPage } from '../statement/Statement.tsx';
import { Plans } from '../plans/Plans.tsx';
import { PriceAlert } from '../price-alert/PriceAlert.tsx';
import { LiveScore } from '../live-score/LiveScore.tsx';
import { MobileInbox } from '../mobile-inbox/MobileInbox.tsx';
import { ChangePassword } from '../password/ChangePassword.tsx';
import { FlashSale } from '../flash-sale/FlashSale.tsx';
import { ClassList } from '../class-list/ClassList.tsx';
import { Newsletter } from '../newsletter/Newsletter.tsx';
import { PostEditor } from '../post-editor/PostEditor.tsx';
import { Announcements } from '../announcements/Announcements.tsx';
import { VoiceNote } from '../voice-note/VoiceNote.tsx';
import { PriceList } from '../price-list/PriceList.tsx';
import { Contributors } from '../contributors/Contributors.tsx';
import { ProductTabs } from '../product-tabs/ProductTabs.tsx';
import { FolderTree } from '../folder-tree/FolderTree.tsx';
import { Promotions } from '../promotions/Promotions.tsx';
import { LocalNotes } from '../local-notes/LocalNotes.tsx';
import { UndoEditor } from '../letter/UndoEditor.tsx';
import { ShareRecipe } from '../share-recipe/ShareRecipe.tsx';
import { PhotoViewer } from '../photos/PhotoViewer.tsx';
import { DeliveryForm } from '../delivery-form/DeliveryForm.tsx';
import { HotelSearch } from '../hotels/HotelSearch.tsx';
import { Lamps } from '../lamps/Lamps.tsx';
import { MailingList } from '../mailing-list/MailingList.tsx';
import { TripTags } from '../trip-tags/TripTags.tsx';
import { GigTickets } from '../gig-tickets/GigTickets.tsx';
import { PrivacySettings } from '../privacy/PrivacySettings.tsx';
import { TrainTicket } from '../train-ticket/TrainTicket.tsx';
import { Pancakes } from '../pancakes/Pancakes.tsx';
import { FolderUpload } from '../album/FolderUpload.tsx';
import { FloorPlan } from '../floor-plan/FloorPlan.tsx';
import { ReadingList } from '../reading-list/ReadingList.tsx';
import { BusStop } from '../bus-stop/BusStop.tsx';
import { Workspace } from '../workspace/Workspace.tsx';
import { SavedSearches } from '../saved-searches/SavedSearches.tsx';
import { Groceries } from '../groceries/Groceries.tsx';
import { EventFeedback } from '../event-feedback/EventFeedback.tsx';
import { OrdersWidget } from '../orders-widget/OrdersWidget.tsx';
import { Highlights } from '../highlights/Highlights.tsx';
import { SellBike } from '../sell-bike/SellBike.tsx';
import { ExpenseClaims } from '../expense-claims/ExpenseClaims.tsx';
import { Flats } from '../flats/Flats.tsx';
import { Parking } from '../parking/Parking.tsx';
import { Drive } from '../drive/Drive.tsx';
import { VillageHall } from '../village-hall/VillageHall.tsx';
import { Assistant } from '../assistant/Assistant.tsx';
import { Comments } from '../comments/Comments.tsx';
import { AlertSettings } from '../alert-settings/AlertSettings.tsx';
import { ChoirSignup } from '../choir/ChoirSignup.tsx';
import { SharedPhotos } from '../shared-photos/SharedPhotos.tsx';
import { MailReader } from '../mail-reader/MailReader.tsx';
import { Receipts } from '../receipts/Receipts.tsx';
import { GuestbookLink } from '../guestbook/GuestbookLink.tsx';
import { Poster } from '../poster/Poster.tsx';
import { FieldNotes } from '../field-notes/FieldNotes.tsx';
import { ClubActivity } from '../club-activity/ClubActivity.tsx';
import { NoticeBoard } from '../notice-board/NoticeBoard.tsx';
import { Prints } from '../prints/Prints.tsx';
import { StudyGroup } from '../study-group/StudyGroup.tsx';
import { BillingDetails } from '../billing-details/BillingDetails.tsx';
import { FlightSearch } from '../flight-search/FlightSearch.tsx';
import { BankTransfer } from '../bank-transfer/BankTransfer.tsx';
import { LibraryCard } from '../library-card/LibraryCard.tsx';
import { Fete } from '../fete/Fete.tsx';
import { Rooms } from '../rooms/Rooms.tsx';
import { Favourites } from '../favourites/Favourites.tsx';
import { Handover } from '../handover/Handover.tsx';
import { TicketContact } from '../ticket-contact/TicketContact.tsx';
import { Handbook } from '../handbook/Handbook.tsx';
import { Barber } from '../barber/Barber.tsx';
import { RunningOrder } from '../running-order/RunningOrder.tsx';
import { SitePhotos } from '../site-photos/SitePhotos.tsx';
import { Staff } from '../staff/Staff.tsx';
import { Answers } from '../answers/Answers.tsx';
import { TileOrder } from '../tile-order/TileOrder.tsx';
import { ShoeSize } from '../shoe-size/ShoeSize.tsx';
import { SavedCards } from '../saved-cards/SavedCards.tsx';
import { StockTake } from '../stock-take/StockTake.tsx';
import { Cookbook } from '../cookbook/Cookbook.tsx';
import { TrailMap } from '../trail-map/TrailMap.tsx';
import { Phrasebook } from '../phrasebook/Phrasebook.tsx';
import { Replies } from '../replies/Replies.tsx';
import { PayslipsLink } from '../payslips/PayslipsLink.tsx';
import { Newsroom, NewsStory } from '../newsroom/Newsroom.tsx';
import { Members } from '../members/Members.tsx';
import { PrimeCounter } from '../prime-counter/PrimeCounter.tsx';
import { PayByBank } from '../pay-by-bank/PayByBank.tsx';
import { KitchenTimer } from '../kitchen-timer/KitchenTimer.tsx';
import { Transcript } from '../transcript/Transcript.tsx';
import { TeamChat } from '../team-chat/TeamChat.tsx';
import { Cinema } from '../cinema/Cinema.tsx';
import { PartsSearch } from '../parts/PartsSearch.tsx';
import { StaffGuide } from '../staff-guide/StaffGuide.tsx';
import { HelpDeskLink } from '../help-desk/HelpDeskLink.tsx';
import { VideoUpload } from '../video-upload/VideoUpload.tsx';
import { ChatHistory } from '../chat-history/ChatHistory.tsx';
import { CloseAccountLink } from '../close-account/CloseAccountLink.tsx';
import { Shipments } from '../shipments/Shipments.tsx';
import { Metronome } from '../metronome/Metronome.tsx';
import { LoyaltyPoints } from '../loyalty-points/LoyaltyPoints.tsx';
import { CafeDashboard } from '../cafe/CafeDashboard.tsx';
import { PrinterStatus } from '../printer/PrinterStatus.tsx';
import { HolidayHomes } from '../holiday-homes/HolidayHomes.tsx';
import { ProfilePhoto } from '../profile-photo/ProfilePhoto.tsx';
import { TravelArticle } from '../travel-article/TravelArticle.tsx';
import { PaperBoat } from '../paper-boat/PaperBoat.tsx';
import { QuickInvoice } from '../quick-invoice/QuickInvoice.tsx';
import { Catalogue } from '../catalogue/Catalogue.tsx';
import { TeamOverview } from '../team-overview/TeamOverview.tsx';
import { RegionPacks } from '../region-packs/RegionPacks.tsx';
import { GymMembership } from '../gym-membership/GymMembership.tsx';
import { CourierPickup } from '../courier-pickup/CourierPickup.tsx';
import { RecipeBox } from '../recipe-box/RecipeBox.tsx';
import { TravelWallet } from '../travel-wallet/TravelWallet.tsx';
import { Weather } from '../weather/Weather.tsx';
import { MeetingRooms } from '../meeting-rooms/MeetingRooms.tsx';
import { ShoppingList } from '../shopping-list/ShoppingList.tsx';
import { ClassTimetable } from '../class-timetable/ClassTimetable.tsx';
import { GuestInvites } from '../guest-invites/GuestInvites.tsx';
import { SharedFiles } from '../shared-files/SharedFiles.tsx';
import { Exhibition } from '../exhibition/Exhibition.tsx';
import { SmsReminders } from '../sms-reminders/SmsReminders.tsx';
import { ParcelLockers } from '../parcel-lockers/ParcelLockers.tsx';
import { FerryTickets } from '../ferry-tickets/FerryTickets.tsx';

const nameKey = (sandbox: string) => `name:${sandbox}`;

export function SandboxShell({ sandbox, page }: { sandbox: string; page: string }) {
  const [name, setName] = useState(() => sessionStorage.getItem(nameKey(sandbox)));
  const info = useQuery({ queryKey: ['sandbox', sandbox], queryFn: () => fetchSandbox(sandbox), staleTime: Infinity });

  if (info.error instanceof HttpError && info.error.status === 404) {
    return (
      <section>
        <h1>Sandbox not found</h1>
        <p>
          It may have expired. <a href="/">Start a new sandbox</a>.
        </p>
      </section>
    );
  }

  if (!name) {
    return (
      <form
        onSubmit={(e: FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          const value = new FormData(e.currentTarget).get('name');
          if (typeof value !== 'string' || !value.trim()) return;
          sessionStorage.setItem(nameKey(sandbox), value.trim());
          setName(value.trim());
        }}
      >
        <h1>Join the sandbox</h1>
        <label>
          Your name <input name="name" maxLength={40} required autoComplete="off" />
        </label>
        <button type="submit">Join</button>
      </form>
    );
  }

  const base = `/s/${sandbox}`;
  const card = /^cards\/(\d+)$/.exec(page);
  const product = /^shop\/([a-z]+)$/.exec(page);
  const split = /^shop\/orders\/(\d+)\/split$/.exec(page);
  const booking = /^booking\/(dates|guests|review|done)$/.exec(page);
  const newsStory = /^newsroom\/(\d+)$/.exec(page);
  const membersPage = /^members(?:\/(sign-in|minutes|accounts))?$/.exec(page);
  return (
    <>
      <SandboxNav sandbox={sandbox} page={page} name={name} />
      {page === 'chat' ? (
        <ChatRoom sandbox={sandbox} name={name} />
      ) : page === 'prime-counter' ? (
        <PrimeCounter />
      ) : page === 'pay-by-bank' ? (
        <PayByBank sandbox={sandbox} />
      ) : page === 'kitchen-timer' ? (
        <KitchenTimer sandbox={sandbox} />
      ) : page === 'transcript' ? (
        <Transcript sandbox={sandbox} />
      ) : page === 'team-chat' ? (
        <TeamChat sandbox={sandbox} />
      ) : page === 'cinema' ? (
        <Cinema sandbox={sandbox} />
      ) : page === 'parts' ? (
        <PartsSearch sandbox={sandbox} />
      ) : page === 'staff-guide' ? (
        <StaffGuide />
      ) : page === 'help-desk' ? (
        <HelpDeskLink sandbox={sandbox} />
      ) : page === 'video-upload' ? (
        <VideoUpload sandbox={sandbox} />
      ) : page === 'chat-history' ? (
        <ChatHistory sandbox={sandbox} />
      ) : page === 'close-account' ? (
        <CloseAccountLink sandbox={sandbox} />
      ) : page === 'shipments' ? (
        <Shipments sandbox={sandbox} />
      ) : page === 'metronome' ? (
        <Metronome />
      ) : page === 'loyalty-points' ? (
        <LoyaltyPoints sandbox={sandbox} />
      ) : page === 'cafe' ? (
        <CafeDashboard sandbox={sandbox} />
      ) : page === 'printer' ? (
        <PrinterStatus sandbox={sandbox} />
      ) : page === 'holiday-homes' ? (
        <HolidayHomes sandbox={sandbox} />
      ) : page === 'profile-photo' ? (
        <ProfilePhoto sandbox={sandbox} />
      ) : page === 'travel-article' ? (
        <TravelArticle sandbox={sandbox} />
      ) : page === 'paper-boat' ? (
        <PaperBoat />
      ) : page === 'quick-invoice' ? (
        <QuickInvoice sandbox={sandbox} />
      ) : page === 'catalogue' ? (
        <Catalogue sandbox={sandbox} />
      ) : page === 'team-overview' ? (
        <TeamOverview sandbox={sandbox} />
      ) : page === 'region-packs' ? (
        <RegionPacks sandbox={sandbox} />
      ) : page === 'gym-membership' ? (
        <GymMembership />
      ) : page === 'courier-pickup' ? (
        <CourierPickup />
      ) : page === 'recipe-box' ? (
        <RecipeBox sandbox={sandbox} />
      ) : page === 'travel-wallet' ? (
        <TravelWallet sandbox={sandbox} />
      ) : page === 'weather' ? (
        <Weather sandbox={sandbox} />
      ) : page === 'meeting-rooms' ? (
        <MeetingRooms sandbox={sandbox} />
      ) : page === 'shopping-list' ? (
        <ShoppingList sandbox={sandbox} />
      ) : page === 'class-timetable' ? (
        <ClassTimetable />
      ) : page === 'guest-invites' ? (
        <GuestInvites />
      ) : page === 'shared-files' ? (
        <SharedFiles />
      ) : page === 'exhibition' ? (
        <Exhibition />
      ) : page === 'sms-reminders' ? (
        <SmsReminders />
      ) : page === 'parcel-lockers' ? (
        <ParcelLockers />
      ) : page === 'ferry-tickets' ? (
        <FerryTickets />
      ) : page === 'board' ? (
        <Board sandbox={sandbox} name={name} />
      ) : card ? (
        <CardEditor key={card[1]} sandbox={sandbox} id={Number(card[1])} name={name} />
      ) : page === 'exports' ? (
        <Exports sandbox={sandbox} />
      ) : page === 'activity' ? (
        <Activity sandbox={sandbox} />
      ) : page === 'settings' ? (
        <Settings sandbox={sandbox} />
      ) : page === 'account' ? (
        <Account sandbox={sandbox} />
      ) : page === 'mail' ? (
        <Mail sandbox={sandbox} />
      ) : page === 'deals' ? (
        <Deals sandbox={sandbox} />
      ) : page === 'gifts' ? (
        <GiftCards />
      ) : page === 'notes' ? (
        <Notes />
      ) : page === 'budget' ? (
        <Budget />
      ) : page === 'plan' ? (
        <Plan sandbox={sandbox} />
      ) : page === 'playlist' ? (
        <Playlist sandbox={sandbox} />
      ) : page === 'topup' ? (
        <TopUp sandbox={sandbox} />
      ) : page === 'draft' ? (
        <Draft sandbox={sandbox} />
      ) : page === 'calendar' ? (
        <Calendar sandbox={sandbox} />
      ) : page === 'contacts' ? (
        <Contacts sandbox={sandbox} />
      ) : page === 'stores' ? (
        <Stores />
      ) : page === 'quote' ? (
        <Quote />
      ) : page === 'feed' ? (
        <Feed sandbox={sandbox} />
      ) : page === 'checklist' ? (
        <Checklist sandbox={sandbox} />
      ) : page === 'vault' ? (
        <Vault sandbox={sandbox} />
      ) : page === 'basket' ? (
        <BasketPage sandbox={sandbox} />
      ) : page === 'support' ? (
        <Support sandbox={sandbox} />
      ) : page === 'receipt' ? (
        <Receipt />
      ) : page === 'signup' ? (
        <Signup />
      ) : page === 'bio' ? (
        <Bio sandbox={sandbox} />
      ) : page === 'search' ? (
        <Search sandbox={sandbox} />
      ) : page === 'invoices' ? (
        <Invoices sandbox={sandbox} />
      ) : page === 'prices' ? (
        <PriceFilter />
      ) : page === 'reminders' ? (
        <Reminders sandbox={sandbox} />
      ) : page === 'address' ? (
        <Address sandbox={sandbox} />
      ) : page === 'feedback' ? (
        <Feedback sandbox={sandbox} />
      ) : page === 'share' ? (
        <Share sandbox={sandbox} />
      ) : page === 'updates' ? (
        <Updates sandbox={sandbox} />
      ) : page === 'inbox' ? (
        <Inbox sandbox={sandbox} />
      ) : page === 'orders' ? (
        <Orders sandbox={sandbox} />
      ) : page === 'files' ? (
        <Files sandbox={sandbox} />
      ) : page === 'tasks' ? (
        <Tasks />
      ) : page === 'itinerary' ? (
        <Itinerary />
      ) : page === 'verify' ? (
        <Verify sandbox={sandbox} />
      ) : page === 'summary' ? (
        <Summary sandbox={sandbox} />
      ) : page === 'shipping' ? (
        <Shipping sandbox={sandbox} />
      ) : page === 'gallery' ? (
        <Gallery sandbox={sandbox} />
      ) : page === 'holiday' ? (
        <Holiday />
      ) : page === 'sign-in' ? (
        <StaySignedIn sandbox={sandbox} />
      ) : page === 'podcast' ? (
        <Podcast sandbox={sandbox} />
      ) : page === 'bakery' ? (
        <SiteMenu />
      ) : page === 'session' ? (
        <IdleSession sandbox={sandbox} />
      ) : page === 'team' ? (
        <Team sandbox={sandbox} />
      ) : page === 'meetings' ? (
        <Meetings sandbox={sandbox} />
      ) : page === 'directory' ? (
        <Directory />
      ) : page === 'confirm-email' ? (
        <ConfirmEmail sandbox={sandbox} />
      ) : page === 'messages' ? (
        <Plurals sandbox={sandbox} />
      ) : page === 'passkeys' ? (
        <Passkeys sandbox={sandbox} />
      ) : page === 'delivery' ? (
        <Delivery sandbox={sandbox} />
      ) : page === 'import' ? (
        <Import sandbox={sandbox} />
      ) : page === 'packing' ? (
        <Packing />
      ) : page === 'help' ? (
        <Help sandbox={sandbox} />
      ) : page === 'review' ? (
        <Review />
      ) : page === 'report' ? (
        <Report />
      ) : page === 'upload' ? (
        <UploadPage sandbox={sandbox} />
      ) : page === 'ticket' ? (
        <Ticket sandbox={sandbox} />
      ) : page === 'timesheet' ? (
        <Timesheet />
      ) : page === 'shop-reviews' ? (
        <Embed />
      ) : page === 'country' ? (
        <Country />
      ) : page === 'appearance' ? (
        <Appearance sandbox={sandbox} />
      ) : page === 'statement' ? (
        <StatementPage sandbox={sandbox} />
      ) : page === 'plans' ? (
        <Plans />
      ) : page === 'price-alert' ? (
        <PriceAlert sandbox={sandbox} />
      ) : page === 'live-score' ? (
        <LiveScore sandbox={sandbox} />
      ) : page === 'mobile-inbox' ? (
        <MobileInbox />
      ) : page === 'password' ? (
        <ChangePassword sandbox={sandbox} />
      ) : page === 'flash-sale' ? (
        <FlashSale sandbox={sandbox} />
      ) : page === 'class-list' ? (
        <ClassList />
      ) : page === 'newsletter' ? (
        <Newsletter sandbox={sandbox} />
      ) : page === 'post-editor' ? (
        <PostEditor sandbox={sandbox} />
      ) : page === 'announcements' ? (
        <Announcements sandbox={sandbox} />
      ) : page === 'voice-note' ? (
        <VoiceNote sandbox={sandbox} />
      ) : page === 'price-list' ? (
        <PriceList sandbox={sandbox} />
      ) : page === 'contributors' ? (
        <Contributors />
      ) : page === 'product-tabs' ? (
        <ProductTabs />
      ) : page === 'folder-tree' ? (
        <FolderTree />
      ) : page === 'promotions' ? (
        <Promotions />
      ) : page === 'local-notes' ? (
        <LocalNotes sandbox={sandbox} />
      ) : page === 'letter' ? (
        <UndoEditor />
      ) : page === 'share-recipe' ? (
        <ShareRecipe />
      ) : page === 'photos' ? (
        <PhotoViewer />
      ) : page === 'delivery-form' ? (
        <DeliveryForm />
      ) : page === 'hotels' ? (
        <HotelSearch />
      ) : page === 'lamps' ? (
        <Lamps />
      ) : page === 'mailing-list' ? (
        <MailingList />
      ) : page === 'trip-tags' ? (
        <TripTags />
      ) : page === 'gig-tickets' ? (
        <GigTickets sandbox={sandbox} />
      ) : page === 'privacy' ? (
        <PrivacySettings />
      ) : page === 'train-ticket' ? (
        <TrainTicket />
      ) : page === 'pancakes' ? (
        <Pancakes />
      ) : page === 'album' ? (
        <FolderUpload sandbox={sandbox} />
      ) : page === 'floor-plan' ? (
        <FloorPlan />
      ) : page === 'reading-list' ? (
        <ReadingList sandbox={sandbox} />
      ) : page === 'bus-stop' ? (
        <BusStop sandbox={sandbox} />
      ) : page === 'workspace' ? (
        <Workspace sandbox={sandbox} />
      ) : page === 'saved-searches' ? (
        <SavedSearches sandbox={sandbox} />
      ) : page === 'groceries' ? (
        <Groceries />
      ) : page === 'event-feedback' ? (
        <EventFeedback sandbox={sandbox} />
      ) : page === 'shop-dashboard' ? (
        <OrdersWidget />
      ) : page === 'highlights' ? (
        <Highlights />
      ) : page === 'sell-bike' ? (
        <SellBike />
      ) : page === 'expense-claims' ? (
        <ExpenseClaims sandbox={sandbox} />
      ) : page === 'flats' ? (
        <Flats sandbox={sandbox} />
      ) : page === 'parking' ? (
        <Parking sandbox={sandbox} />
      ) : page === 'drive' ? (
        <Drive />
      ) : page === 'village-hall' ? (
        <VillageHall />
      ) : page === 'assistant' ? (
        <Assistant sandbox={sandbox} />
      ) : page === 'comments' ? (
        <Comments />
      ) : page === 'alert-settings' ? (
        <AlertSettings sandbox={sandbox} />
      ) : page === 'choir' ? (
        <ChoirSignup />
      ) : page === 'shared-photos' ? (
        <SharedPhotos />
      ) : page === 'mail-reader' ? (
        <MailReader sandbox={sandbox} />
      ) : page === 'receipts' ? (
        <Receipts />
      ) : page === 'guestbook' ? (
        <GuestbookLink sandbox={sandbox} />
      ) : page === 'poster' ? (
        <Poster sandbox={sandbox} />
      ) : page === 'field-notes' ? (
        <FieldNotes sandbox={sandbox} />
      ) : page === 'club-activity' ? (
        <ClubActivity sandbox={sandbox} />
      ) : page === 'notice-board' ? (
        <NoticeBoard sandbox={sandbox} />
      ) : page === 'prints' ? (
        <Prints sandbox={sandbox} />
      ) : page === 'study-group' ? (
        <StudyGroup sandbox={sandbox} name={name} />
      ) : page === 'billing-details' ? (
        <BillingDetails sandbox={sandbox} />
      ) : page === 'flight-search' ? (
        <FlightSearch sandbox={sandbox} />
      ) : page === 'bank-transfer' ? (
        <BankTransfer sandbox={sandbox} />
      ) : page === 'library-card' ? (
        <LibraryCard sandbox={sandbox} />
      ) : page === 'fete' ? (
        <Fete sandbox={sandbox} />
      ) : page === 'rooms' ? (
        <Rooms />
      ) : page === 'favourites' ? (
        <Favourites sandbox={sandbox} />
      ) : page === 'handover' ? (
        <Handover sandbox={sandbox} />
      ) : page === 'ticket-contact' ? (
        <TicketContact sandbox={sandbox} />
      ) : page === 'handbook' ? (
        <Handbook />
      ) : page === 'barber' ? (
        <Barber sandbox={sandbox} name={name} />
      ) : page === 'running-order' ? (
        <RunningOrder sandbox={sandbox} />
      ) : page === 'site-photos' ? (
        <SitePhotos />
      ) : page === 'staff' ? (
        <Staff sandbox={sandbox} />
      ) : page === 'answers' ? (
        <Answers />
      ) : page === 'tile-order' ? (
        <TileOrder sandbox={sandbox} />
      ) : page === 'shoe-size' ? (
        <ShoeSize />
      ) : page === 'saved-cards' ? (
        <SavedCards />
      ) : page === 'stock-take' ? (
        <StockTake />
      ) : page === 'cookbook' ? (
        <Cookbook />
      ) : page === 'trail-map' ? (
        <TrailMap sandbox={sandbox} />
      ) : page === 'phrasebook' ? (
        <Phrasebook sandbox={sandbox} />
      ) : page === 'replies' ? (
        <Replies sandbox={sandbox} />
      ) : page === 'payslips' ? (
        <PayslipsLink sandbox={sandbox} />
      ) : page === 'newsroom' ? (
        <Newsroom sandbox={sandbox} />
      ) : membersPage ? (
        <Members sandbox={sandbox} sub={membersPage[1] ?? ''} />
      ) : newsStory ? (
        <NewsStory sandbox={sandbox} id={Number(newsStory[1])} />
      ) : booking ? (
        <Booking sandbox={sandbox} step={booking[1] as BookingStep} />
      ) : page === 'shop' ? (
        <Shop sandbox={sandbox} />
      ) : split ? (
        <Split key={split[1]} sandbox={sandbox} order={Number(split[1])} />
      ) : product ? (
        <Reviews key={product[1]} sandbox={sandbox} sku={product[1]!} name={name} />
      ) : (
        <SandboxHome base={base} />
      )}
    </>
  );
}

function SandboxHome({ base }: { base: string }) {
  return (
    <section>
      <h1>Sandbox</h1>
      <p>Open this page in a second window or browser to be a second user.</p>
      <ul>
        {PAGES.filter((p) => p.blurb).map((p) => (
          <li key={p.path}>
            <Link href={`${base}/${p.path}`}>{p.label}</Link>
            {p.path === 'account' && (
              <>
                {' and '}
                <Link href={`${base}/mail`}>Mail</Link>
              </>
            )}
            : {p.blurb}
          </li>
        ))}
      </ul>
    </section>
  );
}
