import { useEffect, useRef, useState } from 'react'
import './App.css'
import albumOne from './assets/one.jpg'
import albumTwo from './assets/two.jpg'

function Kitty({ className }) {
  return (
    <span className={className} aria-hidden="true">
      <span className="face"><i /><i /><b /><span className="whiskers" /></span>
      <span className="bow cat-bow" />
    </span>
  )
}

const calendarYear = 2026
const december = 11
const birthdayDay = 12
const firstWeekday = new Date(calendarYear, december, 1).getDay()
const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const albumPhotos = [
  { caption: 'My Brave Girl', src: albumOne, alt: 'A favorite birthday memory' },
  { caption: 'My Sweet Girl', src: albumTwo, alt: 'A special memory worth keeping' },
]

function BirthdayAlbum() {
  return (
    <section className="birthday-album" aria-labelledby="album-heading">
      <h2 id="album-heading">My Pretty Bby Girl</h2>
      <div className="album-notebook">
        <div className="album-paper">
          <span className="album-sparkle" aria-hidden="true">✦</span>
          <Kitty className="album-kitty" />
          {albumPhotos.map(({ caption, src, alt }) => (
            <figure className="album-photo" key={caption}>
              <div className="album-photo-window">
                <img src={src} alt={alt} loading="lazy" />
              </div>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
          <span className="album-heart" aria-hidden="true">♡</span>
        </div>
        <div className="album-binding" aria-hidden="true" />
      </div>
    </section>
  )
}

function BirthdayCalendar() {
  return (
    <table className="calendar">
      <caption>December <small>{calendarYear}</small></caption>
      <thead>
        <tr>
          {weekdays.map((day) => <th key={day} scope="col"><abbr title={day}>{day[0]}</abbr></th>)}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: Math.ceil((firstWeekday + 31) / 7) }, (_, week) => (
          <tr key={week}>
            {weekdays.map((day, index) => {
              const date = week * 7 + index - firstWeekday + 1
              if (date === birthdayDay) {
                return (
                  <td key={day}>
                    <time className="birthday-date" dateTime="2026-12-12" aria-label="December 12, 2026, birthday">
                      {date}<span aria-hidden="true">♥</span>
                    </time>
                  </td>
                )
              }
              return (
                <td key={day}>
                  {date > 0 && date <= 31 && (
                    <span className="calendar-number" style={{ '--day-index': date - 1 }}>{date}</span>
                  )}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)
  const surpriseHeading = useRef(null)
  const letterHeading = useRef(null)
  const page = useRef(null)

  useEffect(() => {
    if (letterOpen) {
      letterHeading.current?.focus()
      window.scrollTo(0, 0)
    } else if (isOpen) {
      surpriseHeading.current?.focus()
    }
  }, [isOpen, letterOpen])

  useEffect(() => {
    if (!letterOpen || !page.current || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        target.classList.add('birthday-revealed')
        observer.unobserve(target)
      })
    }, { threshold: 0.15 })

    page.current.querySelectorAll('section, .letter-greeting, .letter-card').forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [letterOpen])

  return (
    <main ref={page} className={letterOpen ? 'birthday birthday-letter' : isOpen ? 'birthday surprise' : 'birthday'}>
      <div className="kitty-background" aria-hidden="true">
        <Kitty className="kitty-print kitty-print-top" />
        <Kitty className="kitty-print kitty-print-middle" />
        <Kitty className="kitty-print kitty-print-bottom" />
      </div>

      {letterOpen ? (
        <>
          <button className="letter-back" type="button" onClick={() => setLetterOpen(false)}>← Back to calendar</button>
          <h1 ref={letterHeading} tabIndex={-1}>A Song for U</h1>
          <section className="letter-music" aria-label="Birthday music">
            <p>Play a little birthday music while you read.</p>
            <div className="record" aria-hidden="true">
              <Kitty className="record-kitty" />
            </div>
            <span className="play-here">PLAY HERE!</span>
            <iframe
              className="letter-video"
              title="Birthday song on YouTube"
              src="https://www.youtube.com/embed/LRNUYAprBx8?playsinline=1&color=white"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <a className="letter-video-link" href="https://youtu.be/LRNUYAprBx8" target="_blank" rel="noreferrer">
              Open on YouTube
            </a>
          </section>
          <h2 className="letter-greeting">Happy <strong>19th</strong> Birthday!</h2>
          <article className="letter-card" aria-label="Birthday message">
            <p>Hello bby, mwhehe! Finally, it's your day! December 12, 2026, and you're officially 19 naaa. I hope this new chapter of your life brings you more happiness, beautiful memories, and all the things you've been wishing for.</p>
            <p>I'm so proud of the person you're becoming, bby. I hope you continue to enjoy the little things in life and never forget how special and loved you are. I wish I could be there beside you, hug you tight, and celebrate your special day together, but for now, I made this little surprise for you hehe.</p>
            <p>Enjoy your day, my pretty girl. Keep smiling, keep being your cute and silly self, and always remember that no matter how far apart we are, you have someone who's always here for you.</p>
            <p>Happy birthday again, my Shilla. I love you sooo much, mwahhh! ♡</p>
          </article>
          <section className="birthday-wishes" aria-labelledby="wishes-heading">
            <div className="cupcake" aria-hidden="true">
              <span className="cupcake-candle" />
              <span className="cupcake-frosting"><span className="cupcake-sprinkles" /></span>
              <span className="cupcake-wrapper" />
              <Kitty className="cupcake-kitty" />
            </div>
            <div>
              <h2 id="wishes-heading">Wishes for You</h2>
              <ul>
                <li>I hope all the dreams you’ve told me about come true, bby. I’ll always cheer for you.</li>
                <li>I wish you more days full of genuine laughter, smiles, and fewer worries.</li>
                <li>I hope your mind feels calmer and your heart lighter, especially on the hard days.</li>
                <li>I hope you’re surrounded by people who make you feel safe, understood, and appreciated.</li>
                <li>I hope you’re kinder to yourself and remember how amazing you are, even on rough days.</li>
                <li>I hope someday I can hug you and celebrate your birthday beside you. ♡</li>
              </ul>
            </div>
          </section>
          <BirthdayAlbum />
          <section className="birthday-reminder" aria-labelledby="reminder-heading">
            <h2 id="reminder-heading">A Little Reminder for My Bby ♡</h2>
            <div className="reminder-envelope">
              <div className="reminder-note">
                <Kitty className="reminder-kitty" />
                <p>Bby, you're only nineteen, okay? You don't have to figure everything out right away. Take your time, rest when you're tired, and don't be too hard on yourself. Even the smallest things you accomplish are something to be proud of.</p>
                <p>Always remember that I'm here for you, no matter what. I'll always be your kakampi, through your happy days, sad days, and even those days when you don't understand what you're feeling. Don't be shy or scared to tell me what's on your mind, bby. I'll listen to you, whether you want to rant, cry, or just talk about random things. You don't have to pretend you're okay when you're with me.</p>
                <p>And please, never question your worth just because you're having a hard time. You don't have to achieve something big, be productive every day, or make everyone happy just to feel worthy of love. You're enough just by being you, bby. Even when you can't see anything good in yourself, I hope you'll slowly learn to appreciate and love yourself more.</p>
                <p>Please take care of yourself, too. Eat properly, get enough sleep, and be gentle with yourself. Don't compare your progress to others because everyone has their own timing. It's okay to have bad days, to rest, and to ask for help.</p>
                <p>I know I can't always be there physically, but I hope you never forget that you have me. I'm proud of you, not just for the things you achieve, but also for the little efforts you make every day, even when things are difficult.</p>
                <p>You deserve happiness, peace, genuine friendships, and all the beautiful things life has to offer. I hope someday you'll see yourself the way I see you.</p>
                <p>I love you on your good days, your bad days, and even on the days when you don't feel lovable. You don't have to be perfect for me to love you. Just be yourself, okay, bby ko? Mwahhh. ♡</p>
              </div>
              <div className="reminder-pocket" aria-hidden="true"><span>♥</span></div>
            </div>
          </section>
          <section className="personal-message" aria-labelledby="personal-message-heading">
            <h2 id="personal-message-heading">A Message for You</h2>
            <div className="message-paper">
              <Kitty className="message-kitty" />
              <p>Hellooo again, bby! Mwhehe, I hope this little surprise made you smile. I know it's just a website, but I wanted to make something special for you, something you can always come back to whenever you're feeling down, missing me, or just need a little reminder of how much you're loved.</p>
              <p>I wish I could be there to celebrate your birthday, hug you tight, and see your cute smile in person. Hopefully, someday, we won't have to celebrate special occasions through our screens anymore.</p>
              <p>I'm really happy that I get to be part of your life, bby. Thank you for being you and for all the little moments we share, even from miles away. I hope nineteen treats you kindly and brings you closer to the dreams you've always wanted to achieve.</p>
              <p>Whatever life brings, remember that you don't have to face everything alone. You have me, your kakampi, your listener, and someone who genuinely wants to see you happy.</p>
              <p>Enjoy your special day, my pretty girl. You deserve so much happiness, not just today but every day. I hope you'll always find reasons to smile and little things to look forward to.</p>
              <p>Happy 19th birthday again, my Shilla! I love you sooo much, bby. Mwahhh! ♡</p>
              <div className="message-signature">
                <span className="message-sign-off">With lots of love,</span>
                Rence
              </div>
            </div>
          </section>
          <section className="birthday-closing just-for-you" aria-labelledby="just-for-you-heading">
            <Kitty className="closing-kitty" />
            <h2 id="just-for-you-heading">Just for Yoou</h2>
            <p>Happy happy 19th birthday, bby! Mwhehe, another year older naaa. I hope you enjoy your special day, laugh a lot, eat your favorite food, and spend time with the people who make you happy.</p>
            <p>When you blow out your birthday candles, don't forget to make a wish for yourself. I hope everything you've been silently wishing for comes true someday. I know you have dreams you want to achieve, and I'll always believe in you.</p>
            <p>For today, just enjoy being nineteen. You deserve to have fun, feel loved, and be genuinely happy. I wish I could be there to celebrate with you and annoy you with lots of hugs and kisses hehe.</p>
            <p>Happy birthday again, my pretty girl. I hope today becomes a memory you'll look back on with a smile. I love youuu! ♡</p>
          </section>
          <section className="birthday-closing last-message" aria-labelledby="last-message-heading">
            <h2 id="last-message-heading">Last Message for My Bby ♡</h2>
            <p>Happy 19th birthday again, bby! I really wish I could be there right now to hug you tight, kiss your forehead, and celebrate your special day with you. Hopefully, someday, we can finally do all those things together.</p>
            <p>I hope you liked this little surprise I made for you, hehe. I may be far away, but I still wanted to make your birthday a little more special in my own way.</p>
            <p>Please always take care of yourself, enjoy life at your own pace, and never forget that I'm always here for you. I'm really happy that I met you, and I'm looking forward to celebrating more birthdays with you.</p>
            <p>Enjoy your day, my pretty girl. Sending you the biggest hug and lots of kisses from afar. I love you sooo much, Shilla. Happy birthday, bby! Mwahhh! ♡</p>
            <div className="message-signature">Your Rence</div>
          </section>
        </>
      ) : isOpen ? (
        <>
          <h1 ref={surpriseHeading} tabIndex={-1}>A Day Worth Celebrating</h1>
          <div className="calendar-card">
            <Kitty className="calendar-kitty" />
            <BirthdayCalendar />
          </div>
          <p className="surprise-note">A little surprise for your special day is tucked inside this envelope.</p>
          <span className="letter-arrow" aria-hidden="true">↓</span>
          <button
            className="letter-button"
            type="button"
            onClick={() => setLetterOpen(true)}
          >
            <span className="envelope" aria-hidden="true"><span>♥</span></span>
            <span className="gift-button">Open your letter</span>
          </button>
        </>
      ) : (
        <>
          <h1>Happy Birthday</h1>
          <button className="scene" type="button" aria-label="Open your gift" onClick={() => setIsOpen(true)}>
            <span className="sparkle sparkle-left" aria-hidden="true">✦</span>
            <span className="sparkle sparkle-right" aria-hidden="true">✧</span>
            <span className="floating-heart" aria-hidden="true">♡</span>
            <span className="box box-left" />
            <span className="box box-right" />
            <span className="lid">
              <span className="lid-top" />
              <span className="lid-left" />
              <span className="lid-right" />
              <span className="bow" />
            </span>
            <Kitty className="cat" />
          </button>
          <button className="gift-button" type="button" onClick={() => setIsOpen(true)}>Tap to open</button>
        </>
      )}
    </main>
  )
}

export default App
