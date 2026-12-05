// i18n.js
// Language switch: English (default), Turkish and Bulgarian.
// The pages are written in English; after each render the visible texts are translated
// with the tables below. Book titles, names and other data are not translated.

LMS.I18N = (function () {
  var KEY = 'oceans4_lang';
  var lang = 'en';
  try { lang = localStorage.getItem(KEY) || 'en'; } catch (e) { }

  // English text -> [Turkish, Bulgarian]
  var T = {
    // header, menu, footer
    'OCEANS 4 Library': ['OCEANS 4 Kütüphanesi', 'Библиотека OCEANS 4'],
    'University Library Management System': ['Üniversite Kütüphane Yönetim Sistemi', 'Система за управление на университетска библиотека'],
    'SDST course project · OCEANS 4 · prototype with fictitious data': ['SDST ders projesi · OCEANS 4 · kurgusal verilerle prototip', 'Курсов проект по SDST · OCEANS 4 · прототип с измислени данни'],
    'Dashboard': ['Panel', 'Табло'], 'Books': ['Kitaplar', 'Книги'], 'Members': ['Üyeler', 'Членове'],
    'Loans & Returns': ['Ödünç ve İade', 'Заемане и връщане'], 'Reservations': ['Rezervasyonlar', 'Резервации'],
    'Catalogue Search': ['Katalog Arama', 'Търсене в каталога'], 'Import': ['İçe Aktar', 'Импорт'], 'Staff': ['Personel', 'Персонал'],
    'Activity': ['Etkinlik', 'Дейност'], 'Settings': ['Ayarlar', 'Настройки'], 'Search Books': ['Kitap Ara', 'Търсене на книги'],
    'My Account': ['Hesabım', 'Моят профил'], 'Log In': ['Giriş', 'Вход'], 'Log in': ['Giriş yap', 'Вход'], 'Log out': ['Çıkış', 'Изход'],
    'Library staff': ['Kütüphane personeli', 'Библиотечен служител'],
    // login
    'Welcome to OCEANS 4 Library': ['OCEANS 4 Kütüphanesine hoş geldiniz', 'Добре дошли в библиотека OCEANS 4'],
    'Find books, see where they are on the shelf and follow your loans in one place.': ['Kitapları bulun, raftaki yerlerini görün ve ödünçlerinizi tek yerden takip edin.', 'Намирайте книги, вижте къде са на рафта и следете заемите си на едно място.'],
    'books': ['kitap', 'книги'], 'copies': ['kopya', 'екземпляра'], 'members': ['üye', 'членове'],
    'Faculty number or staff username': ['Fakülte numarası veya personel kullanıcı adı', 'Факултетен номер или потребителско име'],
    'Password': ['Şifre', 'Парола'], 'Search the catalogue without logging in': ['Giriş yapmadan kataloğu ara', 'Търсене в каталога без вход'],
    'Demo accounts': ['Deneme hesapları', 'Демо профили'], 'All people in this system are fictitious.': ['Bu sistemdeki tüm kişiler kurgusaldır.', 'Всички хора в системата са измислени.'],
    'Elif Demir, student': ['Elif Demir, öğrenci', 'Елиф Демир, студент'], 'Martin Petrov, student (overdue book)': ['Martin Petrov, öğrenci (gecikmiş kitap)', 'Мартин Петров, студент (просрочена книга)'],
    'Ayse Kaya, student': ['Ayşe Kaya, öğrenci', 'Айше Кая, студент'], 'Dr. Maria Stoyanova, academic': ['Dr. Maria Stoyanova, akademisyen', 'Д-р Мария Стоянова, преподавател'],
    'Georgi Ivanov, not activated yet': ['Georgi Ivanov, henüz aktif değil', 'Георги Иванов, още не е активиран'],
    // search
    'Find your next book': ['Sıradaki kitabını bul', 'Намерете следващата си книга'], 'Search by': ['Arama türü', 'Търсене по'],
    'Title': ['Başlık', 'Заглавие'], 'Author': ['Yazar', 'Автор'], 'ISBN': ['ISBN', 'ISBN'], 'Category': ['Kategori', 'Категория'],
    'Search text': ['Aranacak metin', 'Текст за търсене'], 'Search': ['Ara', 'Търси'],
    'None available': ['Müsait değil', 'Няма налични'],
    'English': ['İngilizce', 'Английски'], 'Turkish': ['Türkçe', 'Турски'], 'Bulgarian': ['Bulgarca', 'Български'],
    // categories
    'Marine Science': ['Deniz Bilimleri', 'Морски науки'], 'Computer Science': ['Bilgisayar Bilimi', 'Компютърни науки'], 'History': ['Tarih', 'История'],
    'Mathematics': ['Matematik', 'Математика'], 'Chemistry': ['Kimya', 'Химия'], 'Physics': ['Fizik', 'Физика'], 'Languages': ['Diller', 'Езици'],
    'Economics': ['Ekonomi', 'Икономика'], 'Biology': ['Biyoloji', 'Биология'], 'Literature': ['Edebiyat', 'Литература'], 'Psychology': ['Psikoloji', 'Психология'],
    'Engineering': ['Mühendislik', 'Инженерство'], 'Law': ['Hukuk', 'Право'], 'Novels': ['Romanlar', 'Романи'],
    // book page
    '← Back': ['← Geri', '← Назад'], 'Year': ['Yıl', 'Година'], 'Publisher': ['Yayınevi', 'Издател'], 'Language': ['Dil', 'Език'],
    'Book ID': ['Kitap No', 'Номер на книга'], 'Copies': ['Kopyalar', 'Екземпляри'], 'Available now': ['Şu an müsait', 'Налични сега'],
    'Reservation queue': ['Rezervasyon sırası', 'Опашка за резервации'], 'Reserve this book': ['Bu kitabı rezerve et', 'Резервирай книгата'],
    'No copy is on the shelf. Earliest expected return:': ['Rafta kopya yok. En erken tahmini iade:', 'Няма екземпляр на рафта. Най-ранно очаквано връщане:'],
    '. This is only an estimate; late returns and the queue can change it.': ['. Bu sadece bir tahmindir; geç iadeler ve sıra bunu değiştirebilir.', '. Това е само прогноза; закъснения и опашката могат да я променят.'],
    'No copy is on the shelf and there is no known return date yet.': ['Rafta kopya yok ve bilinen bir iade tarihi henüz yok.', 'Няма екземпляр на рафта и все още няма известна дата на връщане.'],
    'to reserve this book.': ['ve bu kitabı rezerve et.', 'за да резервирате книгата.'],
    'Copy no.': ['Kopya no.', 'Екз. №'], 'Status': ['Durum', 'Статус'], 'Location': ['Konum', 'Местоположение'], 'Borrower': ['Ödünç alan', 'Читател'],
    'Due date': ['Teslim tarihi', 'Срок за връщане'], 'Change': ['Değiştir', 'Промени'], 'This book has no copies yet.': ['Bu kitabın henüz kopyası yok.', 'Книгата още няма екземпляри.'],
    'Floor': ['Kat', 'Етаж'], 'Section': ['Bölüm', 'Секция'], 'Shelf': ['Raf', 'Рафт'], 'Location no.': ['Konum no.', 'Място №'],
    'Save copy': ['Kopyayı kaydet', 'Запази екземпляра'], 'Cancel': ['İptal', 'Отказ'],
    'ON_LOAN and RESERVED are set automatically by loans, returns and reservations.': ['"Ödünçte" ve "rezerve" durumları ödünç, iade ve rezervasyonlarla otomatik değişir.', 'Статусите „заета" и „резервирана" се задават автоматично.'],
    'Add a copy': ['Kopya ekle', 'Добави екземпляр'], 'Copy number (empty = automatic)': ['Kopya numarası (boş = otomatik)', 'Номер на екземпляра (празно = автоматично)'],
    'Add copy': ['Kopya ekle', 'Добави екземпляр'], 'Edit book details': ['Kitap bilgilerini düzenle', 'Редактиране на книгата'],
    'Save changes': ['Değişiklikleri kaydet', 'Запази промените'], 'Delete book': ['Kitabı sil', 'Изтрий книгата'],
    'Yes, delete this book': ['Evet, bu kitabı sil', 'Да, изтрий книгата'],
    // statuses
    'on shelf': ['rafta', 'на рафта'], 'on loan': ['ödünçte', 'заета'], 'reserved': ['ayrıldı', 'резервирана'], 'being shelved': ['rafa konuyor', 'връща се на рафта'],
    'lost': ['kayıp', 'изгубена'], 'damaged': ['hasarlı', 'повредена'], 'withdrawn': ['kayıttan çıktı', 'отписана'], 'overdue': ['gecikmiş', 'просрочена'],
    'ready': ['hazır', 'готова'], '(late)': ['(geç)', '(със закъснение)'], 'waiting': ['bekliyor', 'чака'], 'On time': ['Zamanında', 'Навреме'],
    // account
    'Books I have now': ['Şu an bende olan kitaplar', 'Книги, които имам сега'], 'Overdue': ['Gecikmiş', 'Просрочени'],
    'Books returned': ['İade edilen kitaplar', 'Върнати книги'], 'My reservations': ['Rezervasyonlarım', 'Моите резервации'],
    'Loan history': ['Ödünç geçmişi', 'История на заемите'], 'Copy': ['Kopya', 'Екземпляр'], 'Borrowed on': ['Alış tarihi', 'Взета на'],
    'Borrowed': ['Alındı', 'Взета'], 'Due': ['Teslim', 'Срок'], 'Returned': ['İade', 'Върната'], 'Requested': ['İstek zamanı', 'Заявена'],
    'Book': ['Kitap', 'Книга'], 'You have no books on loan.': ['Ödünç aldığınız kitap yok.', 'Нямате заети книги.'],
    'You have no active reservations.': ['Aktif rezervasyonunuz yok.', 'Нямате активни резервации.'], 'No returned books yet.': ['Henüz iade edilen kitap yok.', 'Все още няма върнати книги.'],
    '← My account': ['← Hesabım', '← Моят профил'], 'Book:': ['Kitap:', 'Книга:'], 'Requested:': ['İstek zamanı:', 'Заявена:'], 'Status:': ['Durum:', 'Статус:'],
    'Your position in the queue:': ['Sıradaki yeriniz:', 'Вашето място в опашката:'],
    // dashboard
    'Issue or return': ['Ödünç ver / iade al', 'Заемане или връщане'], 'Find a member': ['Üye bul', 'Намери член'],
    'Books (titles)': ['Kitaplar (başlık)', 'Книги (заглавия)'], 'Physical copies': ['Fiziksel kopyalar', 'Физически екземпляри'],
    'Books on loan': ['Ödünçteki kitaplar', 'Заети книги'], 'Active reservations': ['Aktif rezervasyonlar', 'Активни резервации'],
    'Overdue books': ['Gecikmiş kitaplar', 'Просрочени книги'], 'Member': ['Üye', 'Член'], 'Days late': ['Gecikme (gün)', 'Дни закъснение'],
    'No overdue books.': ['Gecikmiş kitap yok.', 'Няма просрочени книги.'], 'Copies by category': ['Kategoriye göre kopyalar', 'Екземпляри по категории'],
    'Recent activity': ['Son işlemler', 'Последни действия'], 'Time': ['Zaman', 'Време'], 'User': ['Kullanıcı', 'Потребител'], 'Action': ['İşlem', 'Действие'],
    'Details': ['Ayrıntı', 'Подробности'], 'Nothing has happened yet.': ['Henüz bir işlem yok.', 'Все още няма действия.'],
    // books list
    'Add a new book': ['Yeni kitap ekle', 'Добави нова книга'], 'Title *': ['Başlık *', 'Заглавие *'], 'Author *': ['Yazar *', 'Автор *'],
    'Category *': ['Kategori *', 'Категория *'], 'Add book': ['Kitap ekle', 'Добави книга'],
    'After saving, add the physical copies on the book page.': ['Kaydettikten sonra fiziksel kopyaları kitap sayfasından ekleyin.', 'След запазване добавете екземплярите от страницата на книгата.'],
    'Filter list': ['Listeyi filtrele', 'Филтриране'], 'Filter': ['Filtrele', 'Филтрирай'], 'Available': ['Müsait', 'Налични'], 'No books found.': ['Kitap bulunamadı.', 'Няма намерени книги.'],
    // members
    'Faculty / institutional number or national ID': ['Fakülte / kurum numarası veya kimlik no', 'Факултетен / служебен номер или ЕГН'],
    'Open member': ['Üyeyi aç', 'Отвори члена'], 'Register a new member': ['Yeni üye kaydet', 'Регистрирай нов член'],
    'Full name *': ['Ad soyad *', 'Име и фамилия *'], 'Full name': ['Ad soyad', 'Име и фамилия'], 'Type': ['Tür', 'Тип'], 'Student': ['Öğrenci', 'Студент'],
    'Academic staff': ['Akademik personel', 'Преподавател'], 'Faculty / institutional no. *': ['Fakülte / kurum no. *', 'Факултетен / служебен № *'],
    'Faculty / institutional no.': ['Fakülte / kurum no.', 'Факултетен / служебен №'], 'National ID *': ['Kimlik no *', 'ЕГН *'], 'National ID': ['Kimlik no', 'ЕГН'],
    'Email *': ['E-posta *', 'Имейл *'], 'Email': ['E-posta', 'Имейл'], 'Phone': ['Telefon', 'Телефон'], 'Register member': ['Üyeyi kaydet', 'Регистрирай'],
    'The account must be activated after the ID card check.': ['Hesap, kimlik kontrolünden sonra aktifleştirilmelidir.', 'Профилът се активира след проверка на личната карта.'],
    'ID': ['No', '№'], 'Name': ['Ad', 'Име'], 'Faculty no.': ['Fakülte no.', 'Факултетен №'], 'Library account': ['Kütüphane hesabı', 'Библиотечен профил'],
    'Books now': ['Şu anki kitaplar', 'Книги сега'], 'Active': ['Aktif', 'Активен'], 'Not activated': ['Aktif değil', 'Неактивиран'],
    'university inactive': ['üniversite kaydı pasif', 'неактивен в университета'], 'No members found.': ['Üye bulunamadı.', 'Няма намерени членове.'],
    '← All members': ['← Tüm üyeler', '← Всички членове'], 'returned': ['iade', 'върнати'],
    'Member details': ['Üye bilgileri', 'Данни за члена'], 'Member ID:': ['Üye no:', 'Членски №:'], 'Type:': ['Tür:', 'Тип:'],
    'Faculty / institutional no.:': ['Fakülte / kurum no.:', 'Факултетен / служебен №:'], 'National ID:': ['Kimlik no:', 'ЕГН:'], 'Email:': ['E-posta:', 'Имейл:'],
    'Phone:': ['Telefon:', 'Телефон:'], 'University status:': ['Üniversite durumu:', 'Статус в университета:'], 'Library account:': ['Kütüphane hesabı:', 'Библиотечен профил:'],
    'Registered:': ['Kayıt tarihi:', 'Регистриран:'], 'Loan rule:': ['Ödünç kuralı:', 'Правило за заемане:'], 'student': ['öğrenci', 'студент'], 'academic': ['akademisyen', 'преподавател'],
    'active': ['aktif', 'активен'], 'inactive': ['pasif', 'неактивен'], 'activated': ['aktif', 'активиран'], 'not activated': ['aktif değil', 'неактивиран'],
    'Activate library account': ['Kütüphane hesabını aktifleştir', 'Активиране на библиотечния профил'],
    'Compare the photo on the official ID card with the person and check the faculty number on the student document.': ['Resmî kimlik kartındaki fotoğrafı kişiyle karşılaştırın ve öğrenci belgesindeki fakülte numarasını kontrol edin.', 'Сравнете снимката в личната карта с лицето и проверете факултетния номер.'],
    'ID card photo and faculty number checked': ['Kimlik fotoğrafı ve fakülte numarası kontrol edildi', 'Снимката и факултетният номер са проверени'],
    'First password for the member': ['Üye için ilk şifre', 'Първа парола за члена'], 'Activate account': ['Hesabı aktifleştir', 'Активирай профила'],
    'Issue a book to this member': ['Bu üyeye kitap ver', 'Заеми книга на този член'], 'Copy number': ['Kopya numarası', 'Номер на екземпляра'],
    'Official ID card checked': ['Resmî kimlik kartı kontrol edildi', 'Личната карта е проверена'], 'Issue loan': ['Ödünç ver', 'Заеми'],
    'Return': ['İade al', 'Върни'], 'No books on loan.': ['Ödünçte kitap yok.', 'Няма заети книги.'], 'No active reservations.': ['Aktif rezervasyon yok.', 'Няма активни резервации.'],
    'No returned books.': ['İade edilmiş kitap yok.', 'Няма върнати книги.'], 'Edit member details': ['Üye bilgilerini düzenle', 'Редактиране на члена'],
    'University status': ['Üniversite durumu', 'Статус в университета'], 'Inactive': ['Pasif', 'Неактивен'], 'Reset password': ['Şifreyi sıfırla', 'Нова парола'],
    'New password for the member': ['Üyenin yeni şifresi', 'Нова парола за члена'], 'Save new password': ['Yeni şifreyi kaydet', 'Запази новата парола'],
    // loans
    'Loans and returns': ['Ödünç ve iade', 'Заемане и връщане'], 'Issue a loan': ['Ödünç ver', 'Заемане на книга'], 'Return a book': ['Kitap iade al', 'Връщане на книга'],
    'Record return': ['İadeyi kaydet', 'Запиши връщането'],
    'If someone is waiting for this book, the copy is held for them automatically.': ['Bu kitabı bekleyen biri varsa kopya otomatik olarak ona ayrılır.', 'Ако някой чака книгата, екземплярът се запазва автоматично за него.'],
    'Waiting for shelving': ['Rafa konmayı bekleyenler', 'Чакат връщане на рафта'], 'Shelved': ['Rafa kondu', 'На рафта'],
    'No books waiting for shelving.': ['Rafa konmayı bekleyen kitap yok.', 'Няма книги за връщане на рафта.'], 'Only overdue': ['Sadece gecikmişler', 'Само просрочени'],
    'Show': ['Göster', 'Покажи'], 'Contact': ['İletişim', 'Контакт'], 'No loans match.': ['Eşleşen ödünç yok.', 'Няма съвпадащи заеми.'],
    'Contact details are shown for overdue loans so staff can contact the member by phone or email.': ['Gecikmiş ödünçlerde iletişim bilgileri gösterilir, böylece personel üyeye telefon veya e-postayla ulaşabilir.', 'При просрочени заеми се показват контактите, за да може персоналът да се свърже с члена.'],
    // reservations
    'First come, first served. A returned copy is held for 3 days; if it is not collected, it goes to the next member.': ['İlk gelen ilk alır. İade edilen kopya 3 gün bekletilir; alınmazsa sıradaki üyeye geçer.', 'Първи дошъл, първи обслужен. Върнатият екземпляр се пази 3 дни, след това отива при следващия.'],
    // import
    'Import records': ['Kayıtları içe aktar', 'Импорт на записи'], 'Type of file': ['Dosya türü', 'Вид файл'], 'Load example file': ['Örnek dosyayı yükle', 'Зареди примерен файл'],
    'CSV content': ['CSV içeriği', 'Съдържание на CSV'], 'Line': ['Satır', 'Ред'], 'Key': ['Anahtar', 'Ключ'], 'Reason': ['Sebep', 'Причина'],
    'All rows were imported.': ['Tüm satırlar içe aktarıldı.', 'Всички редове са импортирани.'],
    'Paste the CSV content exported from the existing Excel files. Rows with missing, duplicate or wrong data are not added; they are listed below for checking.': ['Mevcut Excel dosyalarından dışa aktarılan CSV içeriğini yapıştırın. Eksik, tekrar eden veya hatalı satırlar eklenmez; kontrol için aşağıda listelenir.', 'Поставете CSV съдържанието от Excel файловете. Редове с липсващи, повтарящи се или грешни данни не се добавят, а се показват по-долу.'],
    'Duplicate row in this file': ['Dosyada tekrar eden satır', 'Повтарящ се ред във файла'], 'ISBN is not valid': ['ISBN geçersiz', 'Невалиден ISBN'],
    'Book ID already exists': ['Kitap no zaten var', 'Номерът на книгата вече съществува'], 'ISBN already exists': ['ISBN zaten var', 'ISBN вече съществува'],
    'Copy number already exists': ['Kopya numarası zaten var', 'Номерът на екземпляра вече съществува'], 'Member ID already exists': ['Üye no zaten var', 'Членският № вече съществува'],
    'Faculty number already exists': ['Fakülte numarası zaten var', 'Факултетният № вече съществува'], 'National ID already exists': ['Kimlik no zaten var', 'ЕГН вече съществува'],
    'Type must be student or academic': ['Tür student veya academic olmalı', 'Типът трябва да е student или academic'],
    // staff
    'Staff accounts': ['Personel hesapları', 'Профили на персонала'], 'Username': ['Kullanıcı adı', 'Потребителско име'], 'Added': ['Eklenme', 'Добавен'],
    'you': ['siz', 'вие'], 'Remove': ['Kaldır', 'Премахни'], 'Add a staff member': ['Personel ekle', 'Добави служител'],
    'Password (at least 6 characters)': ['Şifre (en az 6 karakter)', 'Парола (поне 6 знака)'], 'Add staff member': ['Personeli ekle', 'Добави служителя'],
    'Change a password': ['Şifre değiştir', 'Смяна на парола'], 'Account': ['Hesap', 'Профил'], 'New password': ['Yeni şifre', 'Нова парола'],
    'Change password': ['Şifreyi değiştir', 'Смени паролата'],
    // activity and settings
    'Activity log': ['İşlem kaydı', 'Дневник на действията'], 'No activity yet.': ['Henüz işlem yok.', 'Все още няма действия.'],
    'ID card check': ['Kimlik kontrolü', 'Проверка на лична карта'],
    'When this is on, staff must tick that the ID card was checked before activating an account and before every loan (Lab 3 BR-04, BR-05).': ['Açıkken personel, hesap aktifleştirmeden ve her ödünçten önce kimliğin kontrol edildiğini işaretlemelidir (Lab 3 BR-04, BR-05).', 'Когато е включено, персоналът отбелязва проверката на личната карта преди активиране и всяко заемане (Lab 3 BR-04, BR-05).'],
    'Turn ID check off': ['Kimlik kontrolünü kapat', 'Изключи проверката'], 'Turn ID check on': ['Kimlik kontrolünü aç', 'Включи проверката'],
    'Test date': ['Test tarihi', 'Тестова дата'],
    'For testing, the system can use another date instead of today. This is useful to check overdue books and expired reservation holds.': ['Test için sistem bugünün yerine başka bir tarih kullanabilir. Gecikmeleri ve süresi dolan rezervasyonları denemek için kullanışlıdır.', 'За тестове системата може да използва друга дата. Полезно за просрочени книги и изтекли резервации.'],
    'Use this date (empty = real date)': ['Bu tarihi kullan (boş = gerçek tarih)', 'Използвай тази дата (празно = реалната)'], 'Save date': ['Tarihi kaydet', 'Запази датата'],
    'Sample data': ['Örnek veriler', 'Примерни данни'], 'Delete all changes and load the original sample data again.': ['Tüm değişiklikleri sil ve orijinal örnek verileri yeniden yükle.', 'Изтрий всички промени и зареди отново примерните данни.'],
    'Reset sample data': ['Örnek verileri sıfırla', 'Нулирай примерните данни'], 'Automated tests': ['Otomatik testler', 'Автоматични тестове'],
    'The test page runs the Lab 5 test cases (TC-01 to TC-07) and checks for the other requirements on a separate copy of the data.': ['Test sayfası Lab 5 test senaryolarını (TC-01–TC-07) ve diğer gereksinim kontrollerini verilerin ayrı bir kopyasında çalıştırır.', 'Тестовата страница пуска тестовете от Lab 5 (TC-01–TC-07) и другите проверки върху отделно копие на данните.'],
    'Open test page': ['Test sayfasını aç', 'Отвори тестовете'], 'Not available': ['Erişilemiyor', 'Недостъпно'],
    // messages
    'You have logged out.': ['Çıkış yaptınız.', 'Излязохте от системата.'], 'Book deleted.': ['Kitap silindi.', 'Книгата е изтрита.'],
    'Book details saved.': ['Kitap bilgileri kaydedildi.', 'Данните за книгата са запазени.'], 'Member details saved.': ['Üye bilgileri kaydedildi.', 'Данните за члена са запазени.'],
    'New password saved. Give it to the member.': ['Yeni şifre kaydedildi. Üyeye iletin.', 'Новата парола е запазена. Предайте я на члена.'],
    'Password changed.': ['Şifre değiştirildi.', 'Паролата е сменена.'], 'Reservation cancelled.': ['Rezervasyon iptal edildi.', 'Резервацията е отменена.'],
    'Staff account removed.': ['Personel hesabı kaldırıldı.', 'Профилът на служителя е премахнат.'],
    'Sample data has been restored. Please log in again.': ['Örnek veriler geri yüklendi. Lütfen tekrar giriş yapın.', 'Примерните данни са възстановени. Моля, влезте отново.'],
    // errors
    'Wrong username or password.': ['Kullanıcı adı veya şifre yanlış.', 'Грешно потребителско име или парола.'],
    'Your library account is not activated yet. Please visit the library desk with your ID card.': ['Kütüphane hesabınız henüz aktif değil. Lütfen kimlik kartınızla kütüphaneye gelin.', 'Профилът ви още не е активиран. Посетете библиотеката с лична карта.'],
    'Your library account is not activated yet.': ['Kütüphane hesabınız henüz aktif değil.', 'Профилът ви още не е активиран.'],
    'Your university status is inactive. Please contact the library.': ['Üniversite kaydınız pasif. Lütfen kütüphaneyle iletişime geçin.', 'Статусът ви в университета е неактивен. Свържете се с библиотеката.'],
    'Only library staff can do this.': ['Bunu sadece kütüphane personeli yapabilir.', 'Само персоналът може да направи това.'],
    'Please log in as a library member.': ['Lütfen kütüphane üyesi olarak giriş yapın.', 'Моля, влезте като член на библиотеката.'],
    'Your account is not active.': ['Hesabınız aktif değil.', 'Профилът ви не е активен.'], 'This page is only for library staff.': ['Bu sayfa sadece kütüphane personeli içindir.', 'Тази страница е само за персонала.'],
    'You do not have access to this page.': ['Bu sayfaya erişiminiz yok.', 'Нямате достъп до тази страница.'],
    'Record not found or access denied.': ['Kayıt bulunamadı veya erişim reddedildi.', 'Записът не е намерен или достъпът е отказан.'],
    'Reservation not found or access denied.': ['Rezervasyon bulunamadı veya erişim reddedildi.', 'Резервацията не е намерена или достъпът е отказан.'],
    'Reservation not found.': ['Rezervasyon bulunamadı.', 'Резервацията не е намерена.'], 'Book not found.': ['Kitap bulunamadı.', 'Книгата не е намерена.'],
    'Copy not found.': ['Kopya bulunamadı.', 'Екземплярът не е намерен.'], 'Member not found.': ['Üye bulunamadı.', 'Членът не е намерен.'],
    'No member found with this number.': ['Bu numaraya ait üye bulunamadı.', 'Няма член с този номер.'],
    'No member record found. The account cannot be activated.': ['Üye kaydı bulunamadı. Hesap aktifleştirilemez.', 'Няма такъв член. Профилът не може да се активира.'],
    'University status is inactive. Activation refused.': ['Üniversite kaydı pasif. Aktifleştirme reddedildi.', 'Неактивен статус в университета. Активирането е отказано.'],
    'This account is already active.': ['Bu hesap zaten aktif.', 'Профилът вече е активен.'],
    'Please confirm that the ID card photo was checked.': ['Lütfen kimlik fotoğrafının kontrol edildiğini onaylayın.', 'Потвърдете, че снимката в личната карта е проверена.'],
    'Set a first password with at least 4 characters.': ['En az 4 karakterli bir ilk şifre belirleyin.', 'Задайте първа парола с поне 4 знака.'],
    'This member account is not active.': ['Bu üye hesabı aktif değil.', 'Този членски профил не е активен.'],
    'The ID card must be checked for every loan.': ['Her ödünçte kimlik kartı kontrol edilmelidir.', 'Личната карта се проверява при всяко заемане.'],
    'This copy is on hold for another member.': ['Bu kopya başka bir üyeye ayrıldı.', 'Екземплярът е запазен за друг член.'],
    'This copy is not on loan.': ['Bu kopya ödünçte değil.', 'Екземплярът не е зает.'], 'This copy is not waiting for shelving.': ['Bu kopya rafa konmayı beklemiyor.', 'Екземплярът не чака връщане на рафта.'],
    'A copy is available on the shelf now, so no reservation is needed.': ['Şu an rafta müsait bir kopya var, rezervasyona gerek yok.', 'Има наличен екземпляр на рафта, не е нужна резервация.'],
    'There is no copy of this book that can be reserved.': ['Bu kitabın rezerve edilebilecek kopyası yok.', 'Няма екземпляр, който може да се резервира.'],
    'You already have a reservation for this book.': ['Bu kitap için zaten rezervasyonunuz var.', 'Вече имате резервация за тази книга.'],
    'You already have this book on loan.': ['Bu kitap zaten sizde.', 'Тази книга вече е заета от вас.'],
    'This reservation is not active.': ['Bu rezervasyon aktif değil.', 'Резервацията не е активна.'],
    'Title, author and category are required.': ['Başlık, yazar ve kategori zorunludur.', 'Заглавие, автор и категория са задължителни.'],
    'ISBN must have 10 or 13 digits.': ['ISBN 10 veya 13 haneli olmalıdır.', 'ISBN трябва да има 10 или 13 цифри.'],
    'Another book already has this ISBN.': ['Bu ISBN başka bir kitapta var.', 'Друга книга вече има този ISBN.'], 'Year is not valid.': ['Yıl geçersiz.', 'Невалидна година.'],
    'This book has copies on loan or on hold, so it cannot be deleted.': ['Bu kitabın ödünçte veya ayrılmış kopyaları var, silinemez.', 'Книгата има заети или запазени екземпляри и не може да се изтрие.'],
    'This book has members waiting in the reservation queue.': ['Bu kitabı rezervasyon sırasında bekleyen üyeler var.', 'Има членове в опашката за тази книга.'],
    'This book has loan history. Mark its copies as WITHDRAWN instead of deleting.': ['Bu kitabın ödünç geçmişi var. Silmek yerine kopyalarını WITHDRAWN olarak işaretleyin.', 'Книгата има история на заемите. Отбележете екземплярите като WITHDRAWN.'],
    'A new copy must start as ON_SHELF or BEING_SHELVED.': ['Yeni kopya ON_SHELF veya BEING_SHELVED olarak başlamalı.', 'Новият екземпляр започва като ON_SHELF или BEING_SHELVED.'],
    'Floor, section, shelf and location number are required.': ['Kat, bölüm, raf ve konum numarası zorunludur.', 'Етаж, секция, рафт и място са задължителни.'],
    'ON_LOAN and RESERVED can only change through issue and return.': ['ON_LOAN ve RESERVED sadece ödünç ve iade ile değişir.', 'ON_LOAN и RESERVED се променят само при заемане и връщане.'],
    'Unknown status.': ['Bilinmeyen durum.', 'Непознат статус.'],
    'Name, faculty number, national ID and email are required.': ['Ad, fakülte numarası, kimlik no ve e-posta zorunludur.', 'Име, факултетен №, ЕГН и имейл са задължителни.'],
    'Email address is not valid.': ['E-posta adresi geçersiz.', 'Невалиден имейл адрес.'], 'Member type must be student or academic.': ['Üye türü öğrenci veya akademisyen olmalı.', 'Типът трябва да е студент или преподавател.'],
    'This faculty number is already registered.': ['Bu fakülte numarası zaten kayıtlı.', 'Този факултетен № вече е регистриран.'],
    'This national ID is already registered.': ['Bu kimlik no zaten kayıtlı.', 'Това ЕГН вече е регистрирано.'],
    'Activate the account first.': ['Önce hesabı aktifleştirin.', 'Първо активирайте профила.'],
    'Password must have at least 4 characters.': ['Şifre en az 4 karakter olmalı.', 'Паролата трябва да има поне 4 знака.'],
    'Password must have at least 6 characters.': ['Şifre en az 6 karakter olmalı.', 'Паролата трябва да има поне 6 знака.'],
    'Name, username and password are required.': ['Ad, kullanıcı adı ve şifre zorunludur.', 'Име, потребителско име и парола са задължителни.'],
    'Username: 3-20 characters, only letters, numbers, dot or underscore.': ['Kullanıcı adı: 3-20 karakter; sadece harf, rakam, nokta veya alt çizgi.', 'Потребителско име: 3-20 знака, само букви, цифри, точка или долна черта.'],
    'This username is already used.': ['Bu kullanıcı adı zaten kullanılıyor.', 'Това потребителско име вече се използва.'],
    'You cannot remove your own account.': ['Kendi hesabınızı kaldıramazsınız.', 'Не можете да премахнете собствения си профил.'],
    'At least one staff account must remain.': ['En az bir personel hesabı kalmalıdır.', 'Трябва да остане поне един служител.'],
    'Staff account not found.': ['Personel hesabı bulunamadı.', 'Служителят не е намерен.'],
    'The file needs a header row and at least one data row.': ['Dosyada bir başlık satırı ve en az bir veri satırı olmalı.', 'Файлът трябва да има заглавен ред и поне един ред с данни.'],
    'Unknown import type.': ['Bilinmeyen içe aktarma türü.', 'Непознат вид импорт.'], 'Unknown search field.': ['Bilinmeyen arama alanı.', 'Непознато поле за търсене.']
  };

  // texts with changing parts: [pattern, Turkish, Bulgarian] ($1, $2 ... are the parts)
  var P = [
    [/^Welcome, (.+)\.$/, 'Hoş geldiniz, $1.', 'Добре дошли, $1.'],
    [/^Good morning, (.+)$/, 'Günaydın, $1', 'Добро утро, $1'], [/^Good afternoon, (.+)$/, 'İyi günler, $1', 'Добър ден, $1'],
    [/^Good evening, (.+)$/, 'İyi akşamlar, $1', 'Добър вечер, $1'], [/^Hello, (.+)!$/, 'Merhaba, $1!', 'Здравейте, $1!'],
    [/^Today is (\S+)(.*) · (\d+) copies are on the shelf right now\.$/, 'Bugün $1$2 · şu an rafta $3 kopya var.', 'Днес е $1$2 · в момента на рафта има $3 екземпляра.'],
    [/^Search (\d+) titles by title, author, ISBN or category and see exactly where each copy is\.$/, '$1 kitap arasında başlık, yazar, ISBN veya kategoriye göre arayın ve her kopyanın yerini görün.', 'Търсете сред $1 заглавия по заглавие, автор, ISBN или категория и вижте къде е всеки екземпляр.'],
    [/^Floor (\S+), Section (\S+), Shelf (\S+), No\. (\S+)$/, 'Kat $1, Bölüm $2, Raf $3, No $4', 'Етаж $1, секция $2, рафт $3, № $4'],
    [/^by (.+)$/, 'yazar: $1', 'автор: $1'], [/^(\d+) of (\d+) available$/, '$2 kopyadan $1 müsait', '$1 от $2 налични'],
    [/^(\d+) result\(s\)$/, '$1 sonuç', '$1 резултата'], [/^(\d+) book\(s\)$/, '$1 kitap', '$1 книги'], [/^(\d+) member\(s\)$/, '$1 üye', '$1 членове'],
    [/^(\d+) in reservation queue$/, 'Rezervasyon sırasında $1 kişi', '$1 в опашката'],
    [/^Expected back around (\S+) \(estimate\)$/, 'Tahmini iade: $1', 'Очаква се около $1 (прогноза)'],
    [/^Position (\d+) in queue$/, 'Sırada $1.', '$1-ви в опашката'], [/^Position (\d+)$/, 'Sıra $1', 'Място $1'], [/^position (\d+)$/, 'sıra $1', 'място $1'],
    [/^Books on loan now \((\d+)\)$/, 'Şu an ödünçteki kitaplar ($1)', 'Заети книги в момента ($1)'], [/^(\d+) days$/, '$1 gün', '$1 дни'], [/^(\d+) d$/, '$1 g', '$1 д'],
    [/^See all (\d+)$/, 'Tümünü gör ($1)', 'Виж всички ($1)'], [/^Change copy (.+)$/, '$1 kopyasını değiştir', 'Промяна на екземпляр $1'],
    [/^Reservation (RSV-\d+)$/, 'Rezervasyon $1', 'Резервация $1'], [/^Result: (\d+) imported, (\d+) rejected$/, 'Sonuç: $1 aktarıldı, $2 reddedildi', 'Резултат: $1 импортирани, $2 отхвърлени'],
    [/^(\d+) row\(s\) imported, (\d+) rejected\.$/, '$1 satır aktarıldı, $2 reddedildi.', '$1 реда импортирани, $2 отхвърлени.'],
    [/^Date in use: (.+)$/, 'Kullanılan tarih: $1', 'Използвана дата: $1'], [/^Date in use: (\S+)\.$/, 'Kullanılan tarih: $1.', 'Използвана дата: $1.'],
    [/^You can borrow up to (\d+) books for (\d+) days\.$/, 'En fazla $1 kitabı $2 günlüğüne alabilirsiniz.', 'Можете да вземете до $1 книги за $2 дни.'],
    [/^up to (\d+) books, (\d+) days$/, 'en fazla $1 kitap, $2 gün', 'до $1 книги, $2 дни'],
    [/^(student|academic) · (\S+) · library account active$/, '$1 · $2 · kütüphane hesabı aktif', '$1 · $2 · профилът е активен'],
    [/^(student|academic) · (\S+) · library account not activated$/, '$1 · $2 · kütüphane hesabı aktif değil', '$1 · $2 · профилът не е активиран'],
    [/^Columns: (.+)$/, 'Sütunlar: $1', 'Колони: $1'], [/^Missing value: (.+)$/, 'Eksik değer: $1', 'Липсваща стойност: $1'],
    [/^Status: (ON|OFF)$/, 'Durum: $1', 'Статус: $1'],
    [/^"(.+)" issued to (.+)\. Due date: (\S+)\.$/, '"$1" $2 adlı üyeye verildi. Teslim tarihi: $3.', '„$1" е заета от $2. Срок: $3.'],
    [/^Return recorded( \(returned late\))?\. The copy is now on hold for (\S+) \(next in the reservation queue\)\.$/, 'İade kaydedildi$1. Kopya sıradaki üye $2 için ayrıldı.', 'Връщането е записано$1. Екземплярът е запазен за $2.'],
    [/^Return recorded( \(returned late\))?\. The copy is waiting for shelving\.$/, 'İade kaydedildi$1. Kopya rafa konmayı bekliyor.', 'Връщането е записано$1. Екземплярът чака връщане на рафта.'],
    [/^Reservation (\S+) created\. Your position in the queue: (\d+)\.$/, '$1 rezervasyonu oluşturuldu. Sıradaki yeriniz: $2.', 'Резервация $1 е създадена. Вашето място: $2.'],
    [/^Account activated\. (.+) can now log in with faculty number (\S+)\.$/, 'Hesap aktifleştirildi. $1 artık $2 fakülte numarasıyla giriş yapabilir.', 'Профилът е активиран. $1 може да влезе с факултетен № $2.'],
    [/^Book saved with ID (\S+)\. Now add its copies\.$/, 'Kitap $1 numarasıyla kaydedildi. Şimdi kopyalarını ekleyin.', 'Книгата е запазена с № $1. Сега добавете екземплярите.'],
    [/^Copy (\S+) added\.$/, '$1 kopyası eklendi.', 'Екземпляр $1 е добавен.'], [/^Copy (\S+) saved\.$/, '$1 kopyası kaydedildi.', 'Екземпляр $1 е запазен.'],
    [/^Copy (\S+) is now (.+)\.$/, '$1 kopyasının yeni durumu: $2.', 'Екземпляр $1 вече е: $2.'],
    [/^(.+) registered as (\S+)\. Activate the account after the ID check\.$/, '$1, $2 numarasıyla kaydedildi. Kimlik kontrolünden sonra hesabı aktifleştirin.', '$1 е регистриран като $2. Активирайте профила след проверка на картата.'],
    [/^Staff account "(.+)" created for (.+)\.$/, '$2 için "$1" personel hesabı oluşturuldu.', 'Създаден е профил „$1" за $2.'],
    [/^ID card check is now (ON|OFF)\.$/, 'Kimlik kontrolü artık $1.', 'Проверката на лична карта е $1.'],
    [/^Copy number (\S+) already exists\.$/, '$1 kopya numarası zaten var.', 'Екземпляр $1 вече съществува.'],
    [/^This copy cannot be issued\. Status: (\S+)$/, 'Bu kopya ödünç verilemez. Durum: $1', 'Екземплярът не може да се заеме. Статус: $1'],
    [/^Loan limit reached \((\d+) books\)\.$/, 'Ödünç sınırına ulaşıldı ($1 kitap).', 'Достигнат е лимитът ($1 книги).'],
    [/^Header is missing columns: (.+)$/, 'Başlıkta eksik sütunlar: $1', 'Липсващи колони: $1'],
    [/^Book (\S+) does not exist$/, '$1 kitabı yok', 'Книга $1 не съществува'], [/^Status "(.+)" is not allowed$/, '"$1" durumuna izin verilmiyor', 'Статус „$1" не е позволен']
  ];

  function translateText(en) {
    if (lang === 'en') return en;
    var i = lang === 'tr' ? 0 : 1;
    var lead = en.match(/^\s*/)[0], tail = en.match(/\s*$/)[0], core = en.trim();
    if (!core) return en;
    if (T[core]) return lead + T[core][i] + tail;
    for (var k = 0; k < P.length; k++) {
      if (P[k][0].test(core)) return lead + core.replace(P[k][0], P[k][1 + i]) + tail;
    }
    return en;
  }

  // translate every text node and placeholder under root; the English original is kept on the node
  function apply(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), node;
    while ((node = walker.nextNode())) {
      var p = node.parentElement;
      if (!p || p.closest('script,style,textarea,.cover-title,.cover-author,.no-translate')) continue;
      if (p.tagName === 'OPTION' && !p.hasAttribute('value')) continue;   // the text is the option's value
      if (node._en === undefined) node._en = node.nodeValue;
      node.nodeValue = translateText(node._en);
    }
    root.querySelectorAll('[placeholder]').forEach(function (el) {
      if (!el.dataset.phEn) el.dataset.phEn = el.getAttribute('placeholder');
      el.setAttribute('placeholder', translateText(el.dataset.phEn));
    });
  }

  function setLang(l) {
    lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) { }
    document.documentElement.lang = l;
  }

  return { apply: apply, t: translateText, setLang: setLang, current: function () { return lang; } };
})();
