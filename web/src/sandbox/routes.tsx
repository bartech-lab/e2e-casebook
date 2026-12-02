import type { ReactNode } from 'react';
import { Board } from '../board/Board.tsx';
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
import { Shop } from '../shop/Shop.tsx';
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
import { Newsroom } from '../newsroom/Newsroom.tsx';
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
import type { PagePath } from './pages.ts';

// The page each plain sandbox path renders. Every PAGES path is here, except the two the shell
// matches by pattern because they have sub-pages: booking/<step> and members/<sub-page>.
type RoutedPath = Exclude<PagePath, 'booking/dates' | 'members'>;

export const ROUTES: Record<RoutedPath, (p: { sandbox: string; name: string }) => ReactNode> = {
  chat: ({ sandbox, name }) => <ChatRoom sandbox={sandbox} name={name} />,
  'prime-counter': () => <PrimeCounter />,
  'pay-by-bank': ({ sandbox }) => <PayByBank sandbox={sandbox} />,
  'kitchen-timer': ({ sandbox }) => <KitchenTimer sandbox={sandbox} />,
  transcript: ({ sandbox }) => <Transcript sandbox={sandbox} />,
  'team-chat': ({ sandbox }) => <TeamChat sandbox={sandbox} />,
  cinema: ({ sandbox }) => <Cinema sandbox={sandbox} />,
  parts: ({ sandbox }) => <PartsSearch sandbox={sandbox} />,
  'staff-guide': () => <StaffGuide />,
  'help-desk': ({ sandbox }) => <HelpDeskLink sandbox={sandbox} />,
  'video-upload': ({ sandbox }) => <VideoUpload sandbox={sandbox} />,
  'chat-history': ({ sandbox }) => <ChatHistory sandbox={sandbox} />,
  'close-account': ({ sandbox }) => <CloseAccountLink sandbox={sandbox} />,
  shipments: ({ sandbox }) => <Shipments sandbox={sandbox} />,
  metronome: () => <Metronome />,
  'loyalty-points': ({ sandbox }) => <LoyaltyPoints sandbox={sandbox} />,
  cafe: ({ sandbox }) => <CafeDashboard sandbox={sandbox} />,
  printer: ({ sandbox }) => <PrinterStatus sandbox={sandbox} />,
  'holiday-homes': ({ sandbox }) => <HolidayHomes sandbox={sandbox} />,
  'profile-photo': ({ sandbox }) => <ProfilePhoto sandbox={sandbox} />,
  'travel-article': ({ sandbox }) => <TravelArticle sandbox={sandbox} />,
  'paper-boat': () => <PaperBoat />,
  'quick-invoice': ({ sandbox }) => <QuickInvoice sandbox={sandbox} />,
  catalogue: ({ sandbox }) => <Catalogue sandbox={sandbox} />,
  'team-overview': ({ sandbox }) => <TeamOverview sandbox={sandbox} />,
  'region-packs': ({ sandbox }) => <RegionPacks sandbox={sandbox} />,
  'gym-membership': () => <GymMembership />,
  'courier-pickup': () => <CourierPickup />,
  'recipe-box': ({ sandbox }) => <RecipeBox sandbox={sandbox} />,
  'travel-wallet': ({ sandbox }) => <TravelWallet sandbox={sandbox} />,
  weather: ({ sandbox }) => <Weather sandbox={sandbox} />,
  'meeting-rooms': ({ sandbox }) => <MeetingRooms sandbox={sandbox} />,
  'shopping-list': ({ sandbox }) => <ShoppingList sandbox={sandbox} />,
  'class-timetable': () => <ClassTimetable />,
  'guest-invites': () => <GuestInvites />,
  'shared-files': () => <SharedFiles />,
  exhibition: () => <Exhibition />,
  'sms-reminders': () => <SmsReminders />,
  'parcel-lockers': () => <ParcelLockers />,
  'ferry-tickets': () => <FerryTickets />,
  board: ({ sandbox, name }) => <Board sandbox={sandbox} name={name} />,
  exports: ({ sandbox }) => <Exports sandbox={sandbox} />,
  activity: ({ sandbox }) => <Activity sandbox={sandbox} />,
  settings: ({ sandbox }) => <Settings sandbox={sandbox} />,
  account: ({ sandbox }) => <Account sandbox={sandbox} />,
  mail: ({ sandbox }) => <Mail sandbox={sandbox} />,
  deals: ({ sandbox }) => <Deals sandbox={sandbox} />,
  gifts: () => <GiftCards />,
  notes: () => <Notes />,
  budget: () => <Budget />,
  plan: ({ sandbox }) => <Plan sandbox={sandbox} />,
  playlist: ({ sandbox }) => <Playlist sandbox={sandbox} />,
  topup: ({ sandbox }) => <TopUp sandbox={sandbox} />,
  draft: ({ sandbox }) => <Draft sandbox={sandbox} />,
  calendar: ({ sandbox }) => <Calendar sandbox={sandbox} />,
  contacts: ({ sandbox }) => <Contacts sandbox={sandbox} />,
  stores: () => <Stores />,
  quote: () => <Quote />,
  feed: ({ sandbox }) => <Feed sandbox={sandbox} />,
  checklist: ({ sandbox }) => <Checklist sandbox={sandbox} />,
  vault: ({ sandbox }) => <Vault sandbox={sandbox} />,
  basket: ({ sandbox }) => <BasketPage sandbox={sandbox} />,
  support: ({ sandbox }) => <Support sandbox={sandbox} />,
  receipt: () => <Receipt />,
  signup: () => <Signup />,
  bio: ({ sandbox }) => <Bio sandbox={sandbox} />,
  search: ({ sandbox }) => <Search sandbox={sandbox} />,
  invoices: ({ sandbox }) => <Invoices sandbox={sandbox} />,
  prices: () => <PriceFilter />,
  reminders: ({ sandbox }) => <Reminders sandbox={sandbox} />,
  address: ({ sandbox }) => <Address sandbox={sandbox} />,
  feedback: ({ sandbox }) => <Feedback sandbox={sandbox} />,
  share: ({ sandbox }) => <Share sandbox={sandbox} />,
  updates: ({ sandbox }) => <Updates sandbox={sandbox} />,
  inbox: ({ sandbox }) => <Inbox sandbox={sandbox} />,
  orders: ({ sandbox }) => <Orders sandbox={sandbox} />,
  files: ({ sandbox }) => <Files sandbox={sandbox} />,
  tasks: () => <Tasks />,
  itinerary: () => <Itinerary />,
  verify: ({ sandbox }) => <Verify sandbox={sandbox} />,
  summary: ({ sandbox }) => <Summary sandbox={sandbox} />,
  shipping: ({ sandbox }) => <Shipping sandbox={sandbox} />,
  gallery: ({ sandbox }) => <Gallery sandbox={sandbox} />,
  holiday: () => <Holiday />,
  'sign-in': ({ sandbox }) => <StaySignedIn sandbox={sandbox} />,
  podcast: ({ sandbox }) => <Podcast sandbox={sandbox} />,
  bakery: () => <SiteMenu />,
  session: ({ sandbox }) => <IdleSession sandbox={sandbox} />,
  team: ({ sandbox }) => <Team sandbox={sandbox} />,
  meetings: ({ sandbox }) => <Meetings sandbox={sandbox} />,
  directory: () => <Directory />,
  'confirm-email': ({ sandbox }) => <ConfirmEmail sandbox={sandbox} />,
  messages: ({ sandbox }) => <Plurals sandbox={sandbox} />,
  passkeys: ({ sandbox }) => <Passkeys sandbox={sandbox} />,
  delivery: ({ sandbox }) => <Delivery sandbox={sandbox} />,
  import: ({ sandbox }) => <Import sandbox={sandbox} />,
  packing: () => <Packing />,
  help: ({ sandbox }) => <Help sandbox={sandbox} />,
  review: () => <Review />,
  report: () => <Report />,
  upload: ({ sandbox }) => <UploadPage sandbox={sandbox} />,
  ticket: ({ sandbox }) => <Ticket sandbox={sandbox} />,
  timesheet: () => <Timesheet />,
  'shop-reviews': () => <Embed />,
  country: () => <Country />,
  appearance: ({ sandbox }) => <Appearance sandbox={sandbox} />,
  statement: ({ sandbox }) => <StatementPage sandbox={sandbox} />,
  plans: () => <Plans />,
  'price-alert': ({ sandbox }) => <PriceAlert sandbox={sandbox} />,
  'live-score': ({ sandbox }) => <LiveScore sandbox={sandbox} />,
  'mobile-inbox': () => <MobileInbox />,
  password: ({ sandbox }) => <ChangePassword sandbox={sandbox} />,
  'flash-sale': ({ sandbox }) => <FlashSale sandbox={sandbox} />,
  'class-list': () => <ClassList />,
  newsletter: ({ sandbox }) => <Newsletter sandbox={sandbox} />,
  'post-editor': ({ sandbox }) => <PostEditor sandbox={sandbox} />,
  announcements: ({ sandbox }) => <Announcements sandbox={sandbox} />,
  'voice-note': ({ sandbox }) => <VoiceNote sandbox={sandbox} />,
  'price-list': ({ sandbox }) => <PriceList sandbox={sandbox} />,
  contributors: () => <Contributors />,
  'product-tabs': () => <ProductTabs />,
  'folder-tree': () => <FolderTree />,
  promotions: () => <Promotions />,
  'local-notes': ({ sandbox }) => <LocalNotes sandbox={sandbox} />,
  letter: () => <UndoEditor />,
  'share-recipe': () => <ShareRecipe />,
  photos: () => <PhotoViewer />,
  'delivery-form': () => <DeliveryForm />,
  hotels: () => <HotelSearch />,
  lamps: () => <Lamps />,
  'mailing-list': () => <MailingList />,
  'trip-tags': () => <TripTags />,
  'gig-tickets': ({ sandbox }) => <GigTickets sandbox={sandbox} />,
  privacy: () => <PrivacySettings />,
  'train-ticket': () => <TrainTicket />,
  pancakes: () => <Pancakes />,
  album: ({ sandbox }) => <FolderUpload sandbox={sandbox} />,
  'floor-plan': () => <FloorPlan />,
  'reading-list': ({ sandbox }) => <ReadingList sandbox={sandbox} />,
  'bus-stop': ({ sandbox }) => <BusStop sandbox={sandbox} />,
  workspace: ({ sandbox }) => <Workspace sandbox={sandbox} />,
  'saved-searches': ({ sandbox }) => <SavedSearches sandbox={sandbox} />,
  groceries: () => <Groceries />,
  'event-feedback': ({ sandbox }) => <EventFeedback sandbox={sandbox} />,
  'shop-dashboard': () => <OrdersWidget />,
  highlights: () => <Highlights />,
  'sell-bike': () => <SellBike />,
  'expense-claims': ({ sandbox }) => <ExpenseClaims sandbox={sandbox} />,
  flats: ({ sandbox }) => <Flats sandbox={sandbox} />,
  parking: ({ sandbox }) => <Parking sandbox={sandbox} />,
  drive: () => <Drive />,
  'village-hall': () => <VillageHall />,
  assistant: ({ sandbox }) => <Assistant sandbox={sandbox} />,
  comments: () => <Comments />,
  'alert-settings': ({ sandbox }) => <AlertSettings sandbox={sandbox} />,
  choir: () => <ChoirSignup />,
  'shared-photos': () => <SharedPhotos />,
  'mail-reader': ({ sandbox }) => <MailReader sandbox={sandbox} />,
  receipts: () => <Receipts />,
  guestbook: ({ sandbox }) => <GuestbookLink sandbox={sandbox} />,
  poster: ({ sandbox }) => <Poster sandbox={sandbox} />,
  'field-notes': ({ sandbox }) => <FieldNotes sandbox={sandbox} />,
  'club-activity': ({ sandbox }) => <ClubActivity sandbox={sandbox} />,
  'notice-board': ({ sandbox }) => <NoticeBoard sandbox={sandbox} />,
  prints: ({ sandbox }) => <Prints sandbox={sandbox} />,
  'study-group': ({ sandbox, name }) => <StudyGroup sandbox={sandbox} name={name} />,
  'billing-details': ({ sandbox }) => <BillingDetails sandbox={sandbox} />,
  'flight-search': ({ sandbox }) => <FlightSearch sandbox={sandbox} />,
  'bank-transfer': ({ sandbox }) => <BankTransfer sandbox={sandbox} />,
  'library-card': ({ sandbox }) => <LibraryCard sandbox={sandbox} />,
  fete: ({ sandbox }) => <Fete sandbox={sandbox} />,
  rooms: () => <Rooms />,
  favourites: ({ sandbox }) => <Favourites sandbox={sandbox} />,
  handover: ({ sandbox }) => <Handover sandbox={sandbox} />,
  'ticket-contact': ({ sandbox }) => <TicketContact sandbox={sandbox} />,
  handbook: () => <Handbook />,
  barber: ({ sandbox, name }) => <Barber sandbox={sandbox} name={name} />,
  'running-order': ({ sandbox }) => <RunningOrder sandbox={sandbox} />,
  'site-photos': () => <SitePhotos />,
  staff: ({ sandbox }) => <Staff sandbox={sandbox} />,
  answers: () => <Answers />,
  'tile-order': ({ sandbox }) => <TileOrder sandbox={sandbox} />,
  'shoe-size': () => <ShoeSize />,
  'saved-cards': () => <SavedCards />,
  'stock-take': () => <StockTake />,
  cookbook: () => <Cookbook />,
  'trail-map': ({ sandbox }) => <TrailMap sandbox={sandbox} />,
  phrasebook: ({ sandbox }) => <Phrasebook sandbox={sandbox} />,
  replies: ({ sandbox }) => <Replies sandbox={sandbox} />,
  payslips: ({ sandbox }) => <PayslipsLink sandbox={sandbox} />,
  newsroom: ({ sandbox }) => <Newsroom sandbox={sandbox} />,
  shop: ({ sandbox }) => <Shop sandbox={sandbox} />,
};
