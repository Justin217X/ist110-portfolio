// Discussion prompts, responses, skills, and reflections.
export const discussions = [
  {
    id: 'introduction',
    lesson: 'L01',
    title: 'Introduce Yourself and Explain What Interests You Most in IT',
    prompt: `Introduce yourself, describe the IT discipline that interests you most, and identify its strengths, limitations, and possible careers. Also discuss your technical strengths and weaknesses.`,
    response: `Hi everyone, my name is Justin. I am a Software Engineering major with a minor in Information Sciences and Technology, and I am currently in my final year of college. Outside of school, I enjoy gaming and working on personal programming projects, particularly web applications.

The IT discipline that interests me most is software engineering because I like taking an idea or problem and turning it into a working application. One of the biggest strengths of software engineering is its ability to solve real problems by making tools that make tasks easier, faster, or more accessible for users. I also like that there can be many different ways to approach the same problem, which allows me to be more creative. One weakness I see with software engineering is how quickly technology changes. There is always another language, framework, or tool to learn, so keeping your skills up to date can be challenging. Some careers in this area include software developer, software engineer, systems software developer, and quality assurance analyst or tester (U.S. Bureau of Labor Statistics, 2025).

My current technical strengths are programming and web development. I have experience with Python, JavaScript, TypeScript, React, and Flask through both individual and team projects. One weakness I have is that I don't know much about hardware. I've learned it in classes before, but it has never stuck with me. I also want to become more confident explaining my technical decisions.

**Reference:**

Bureau of Labor Statistics, U.S. Department of Labor, Occupational Outlook Handbook, Software Developers, Quality Assurance Analysts, and Testers, at [BLS Occupational Outlook Handbook](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm) (visited August 27, 2026).`,
    skills: ['Professional Communication', 'Career Research'],
    reflection:
      "This discussion gave me a chance to explain why I chose software engineering and think about what I still want to improve. I'm comfortable with programming and web development, but I know I need to get better at explaining my technical decisions and understanding hardware. Researching possible careers also reminded me how many directions there are within software engineering.",
  },
  {
    id: 'binary-statement',
    lesson: 'L02',
    title: 'Binary Statement',
    prompt: `Translate the three provided binary strings into text using an ASCII table. Explain the process, challenges, and the importance of binary representation in digital communication.`,
    response: `The binary code translations are:

1. Hello
2. This is a binary code
3. I love data\\n\\n

('\\n' represents newline, but that might not show well here so I typed it out)

To translate the binary, I took each chunk of eight bits and then converted it into decimal values. The leftmost bit represents 2⁷ and it decreases as it goes right until the rightmost bit represents 2⁰. You just need to add the bits that are '1.' After you get the decimal values, you then use the ASCII table to find the character that matches the decimal value. I'll show the first binary code string as an example:

01001000 = 2⁶ + 2³ = 72 = 'H'  
01100101 = 2⁶ + 2⁵ + 2² + 2⁰ = 101 = 'e'  
01101100 = 2⁶ + 2⁵ + 2³ + 2² = 108 = 'l'  
01101100 = 2⁶ + 2⁵ + 2³ + 2² = 108 = 'l'  
01101111 = 2⁶ + 2⁵ + 2³ + 2² + 2¹ + 2⁰ = 111 = 'o'

I made sure to confirm my answers using the converter and the ASCII table given to us in 2.5 Representing information as bits. The main challenge was keeping track of all the groups since one wrong number could result in a completely different character. It becomes easier as you keep going since you will see repeats like space being 00100000. This activity reinforced the role of binary code by showing how computers can take something we understand, like text, and represent it using only 0s and 1s. At first, the binary strings just looked like a bunch of numbers, but after using ASCII to translate them, they turned into actual words and sentences.`,
    skills: ['Binary Representation', 'ASCII Decoding'],
    reflection:
      'The hardest part was keeping track of each eight-bit group without mixing up the place values. Once I worked through a few letters, I started recognizing repeated patterns, especially the code for a space. It made the connection between binary numbers and the text we see on a screen much easier to understand.',
  },
  {
    id: 'data-analytics',
    lesson: 'L03',
    title: 'Data Analytics',
    prompt: `Identify a confusing or unclear concept from descriptive, predictive, and prescriptive analytics, and invite classmates to help clarify it.`,
    response: `The terms descriptive, predictive, and prescriptive analytics were actually pretty straightforward for me. Descriptive analytics explains what the data shows, predictive analytics is used to make predictions, and prescriptive analytics is used to make decisions based on data. The concept I found more confusing in this lesson was abstraction. As I understand it, abstraction means simplifying something by focusing on the important parts and ignoring details that are not necessary, but I still find it a little difficult to know how much information should be removed before something becomes too simplified. Can someone try to break it down for me?`,
    skills: ['Data Analytics Concepts', 'Abstraction'],
    reflection:
      'I understood the differences between descriptive, predictive, and prescriptive analytics, but I was less certain about abstraction. Writing this post helped me put that confusion into words. I think the main challenge with abstraction is knowing which details are important enough to keep when simplifying a problem.',
  },
  {
    id: 'hardware',
    lesson: 'L04',
    title: 'Hardware',
    prompt: `Choose two hardware topics and discuss them with examples and reliable sources. This post addresses hardware evolution and gaming/graphics.`,
    response: `**Hardware Evolution:**

Computer hardware has evolved tremendously over the years. Older computers were limited in that they were larger, slower, more expensive, and could only store or process a small amount of information compared to modern computers. Over time, one of the biggest reasons hardware improved was that engineers were able to make transistors smaller. This allowed more transistors to fit onto a single chip, which is the basic idea behind Moore’s Law. As transistors became smaller, processors were able to do more work in less space and at higher speeds. This is part of why computers went from running at only a few megahertz to reaching several gigahertz. Eventually, increasing speed started creating problems with heat and power usage and because of that, manufacturers could not just keep raising clock speeds forever. Instead, newer processors began using multiple cores, larger caches, and other specialized hardware to keep improving performance. Storage has also changed a lot. Older systems mainly used hard drives with spinning disks and moving parts, while newer computers often use SSDs that rely on flash memory. SSDs are much faster and have no moving parts, but hard drives can still be useful because they usually offer more storage for a lower price.

**Gaming and Graphics:**

Gaming has also changed a lot as computer hardware has improved. Older games had much simpler graphics because computers could only process a limited amount of visual information at once. As graphics hardware became more powerful, games were able to use more detailed textures, smoother animations, better lighting, and larger 3D environments. The GPU is one of the most important parts of gaming because it is designed to handle many calculations at the same time. The GPU handles things like textures, lighting, shadows, animations, and the pixels being displayed. A stronger GPU can help games run at higher frame rates, higher resolutions, and better graphics settings. Newer GPUs can also support features such as ray tracing, which can make lighting, shadows, and reflections look more realistic. The CPU handles things like game logic, player inputs, and other processes happening in the background, while RAM gives the system quick access to the data the game is currently using.

**Source:** [Intel — What Is a GPU?](https://www.intel.com/content/www/us/en/products/docs/processors/what-is-a-gpu.html)`,
    skills: ['Hardware Fundamentals', 'Technical Research'],
    reflection:
      'I picked hardware evolution and gaming because I was already interested in how computer performance affects games. Researching them helped me connect improvements in processors, storage, and graphics hardware to things I actually notice when playing. I also got a better sense of why performance improvements are not as simple as making the clock speed higher.',
  },
  {
    id: 'operating-system',
    lesson: 'L05',
    title: 'Operating System',
    prompt: `Write a creative love letter or break-up letter to an operating system or application you frequently use, reflecting on its role in your life.`,
    response: `Dear YouTube,

You have been part of my life for as long as I can remember.

I grew up watching you. Through every stage of my life, you were always there whenever I needed to smile, laugh, or just forget about everything else for a little while, even during the moments when I did not think I could. Some of my favorite memories come from finding a new channel, getting hooked on a series, or watching someone play a game I loved. Even now, I still find videos that bring back that same feeling I had when I was younger.

You have also given me a place to dream. Watching creators build communities, make people laugh, and turn something they genuinely enjoy into something bigger has always stuck with me. Sometimes I watch a video and think about how cool it would be to make something that gives someone else that same feeling. In that way, you have been more than just entertainment to me. You have been a source of inspiration too.

Of course, you are not perfect. I have definitely lost way too much time watching “just one more video,” and your recommendations can send me down some very strange rabbit holes. But even with all of that, I keep coming back because you have been, and will continue to be, there for so many different moments in my life.

So thank you, YouTube, for the laughs, the memories, the late nights, the random discoveries, and the dreams you helped create along the way.

Sincerely,  
Justin`,
    skills: ['Creative Communication', 'Technology Reflection'],
    reflection:
      "This was a different kind of discussion because I wrote a letter instead of explaining a technical concept. I chose YouTube because I've used it for years, both for entertainment and inspiration. Writing the letter made me realize that the applications we use can become part of our routines and memories, even when they have drawbacks like taking up too much time.",
  },
  {
    id: 'programming-languages',
    lesson: 'L06',
    title: 'Programming Languages',
    prompt: `Choose two topics comparing machine, assembly, and high-level programming languages. This post addresses fundamental differences and learning curves.`,
    response: `**1. Fundamental Differences**

The biggest difference between machine, assembly, and high-level languages is how close they are to the computer itself. Machine language is the lowest level because it is made entirely of 0s and 1s that the CPU can understand directly. Assembly language makes those same kinds of instructions easier for a person to read by using commands instead of binary, but it still stays very close to the hardware. An assembler then translates the assembly code into machine language. High-level languages such as Python are much more abstract and are designed to be easier for people to read and write. A compiler or interpreter handles translating those instructions into something the computer can actually execute.

**5. Learning Curve**

Machine language would be the hardest for a beginner tog grasp since they will be working directly with 0s and 1s, which would make even simple programs difficult to understand. Assembly is a little easier because the instructions are readable, but it still requires you to think much more about memory and what the computer is doing at a low level. I have worked with MIPS assembly before, and compared to something like Python, it took a lot more effort to do things that would only take a few lines in a high-level language. Python is much easier to start with because the syntax was designed to be more readable and a lot of the lower-level work is hidden. That's exactly why high-level languages are better for beginners, since they can focus more on solving the problem instead of worrying about every small hardware level detail. Basically, high level languages require less knowledge of what the computer is doing underneath your code.`,
    skills: ['Programming Languages', 'Abstraction Levels'],
    reflection:
      "I've worked with high-level languages and MIPS assembly before, so I could compare them from experience. Assembly required more attention to low-level details, while Python lets me focus on what the program should do. This discussion helped me explain why abstraction makes programming more approachable, even though lower-level languages still have important uses.",
  },
  {
    id: 'data-organization',
    lesson: 'L07',
    title: 'Data Organization',
    prompt: `Find an example of an Excel macro, explain the task it automates, its benefits and limitations, opportunities for customization, and security considerations.`,
    response: `1. The example I found was an Excel task tracker that uses VBA macros to automatically organize tasks based on things like status and priority. I liked this example because I could see myself adapting it into a tracker for work, classes, and personal projects.

2. I could use this to keep track of work tasks, class assignments, and personal projects in one spreadsheet. The macro could automatically move or sort tasks when their status changes, which would save time compared to organizing everything by hand.

3. The macro uses VBA, which is the programming language Excel uses for automation. The code can check values in cells, e.g. whether a task is marked “In Progress” or “Completed,” and then perform an action based on that value.

4. The main benefit is that it would keep my tasks organized and make it easier to see what I still need to finish. One challenge is that changing the layout or column names could cause the macro to stop working correctly.

5. The tracker could be changed depending on what I need. I could add categories for work, school, and personal projects, along with things like priority, deadlines, or progress.

6. I found a YouTube video called “Upgraded Automatic Task Tracker In Excel with VBA Automation” by Sheets By Olan. It shows how a task tracker can be automated with VBA:
[Upgraded Automatic Task Tracker in Excel with VBA Automation](https://www.youtube.com/watch?v=1Hh9WEStYg8)

.

7. Macros can contain code, so I would only run macros from files or sources I trust. If I downloaded a spreadsheet from somewhere random, I would not enable its macros without checking where it came from first.`,
    skills: ['Spreadsheet Automation', 'Macro Security'],
    reflection:
      'I liked the idea of automating a task tracker because it is something I could actually use for school, work, and personal projects. Looking into VBA macros helped me see how spreadsheets can do more than store information. It also reminded me that automation needs to be maintained carefully, since changes to the spreadsheet can affect how the macro works.',
  },
  {
    id: 'internet-and-web',
    lesson: 'L09',
    title: 'The Internet and the Web',
    prompt: `Explain the difference between the Internet and the World Wide Web, then discuss two additional topics. This post covers historical context and underlying technologies.`,
    response: `**Defining the Internet and the Web: Differentiate between the terms "Internet" and "World Wide Web." What is the Internet, and what role does it play in enabling global connectivity? How does the Web relate to the Internet, and what additional layer does it bring to the digital experience?**

The Internet and the World Wide Web are connected, but are not the same thing. The Internet is the physical network that connects computers and other electronic devices around the world so they can send information to each other, while the Web is one of the things that uses the Internet. It is made up of websites and webpages that we access through a browser. You can say that the Internet is the system that connects everything, and the Web is one of the main ways we use that system.

**Historical Context**

The Internet came before the Web. Its early roots go back to ARPANET in the 1960s, and later the National Science Foundation created NSFNet in the 1980s to connect universities and government research labs. In the early 1990s, the Web was made to help physicists share data, but it ultimately made the Internet much easier for regular people to use. Before the Web, people used the Internet for things like email and transferring files, but the Web made it possible to browse webpages and move from one page to another by clicking links.

**Underlying Technologies**

A lot is happening in the background when we use the Internet and the Web. Transmission Control Protocol/Internet Protocol (TCP/IP), gives computers rules for sending information to each other. That information is broken into smaller pieces called packets that are sent across the network and then put back together when it reaches the destination. Routers help move those packets while Internet Protocol addresses (IP addresses) tell the network where the devices are. The Domain Name System (DNS) makes it easier to remember websites by connecting names like google.com to those IP addresses. On the Web side, Hypertext Markup Language (HTML) is used to create webpages, Hypertext Transfer Protocol (HTTP) is used to transfer them, and browsers like Chrome or Safari display them for us.`,
    skills: ['Networking Fundamentals', 'Web Technologies'],
    reflection:
      'I was already familiar with websites and web development, but this discussion pushed me to explain the systems underneath them. Breaking down the difference between the Internet and the Web, along with TCP/IP, DNS, and HTTP, helped me connect concepts that are easy to take for granted when browsing. It was good practice explaining technical topics in simpler terms.',
  },
  {
    id: 'database-privacy',
    lesson: 'L11',
    title: 'Database Technology and Privacy Issues',
    prompt: `Research how widespread database technology affects privacy, and support your analysis with sources rather than personal opinion alone.`,
    response: `While thinking about privacy and database technology, I realized that I interact with databases a lot more than I think. I don’t really use social media much, but I still watch YouTube videos and TikToks, read novels online, and Google things pretty often. All of those can store information about what I search for, what I watch, what I click on, and what I seem to be interested in. I never thought of a normal Google search as part of a database system, but the lesson explained that a digital footprint is more than just what someone posts. It also includes IP addresses, metadata, activity records, and information that can be inferred by putting those pieces together.

I do care about privacy, but only up to a point. I’m okay with some of my data being collected if I’m getting something useful out of it, like better recommendations on YouTube or TikTok. What bothers me more is when information is collected without me really knowing what is being done with it, especially something like my full search history. I think this is probably closer to how a lot of younger people see privacy. The Network Readiness Index argues that digital natives still care about privacy, but tend to focus more on having control over their information and who can access it (Chaduneli & Saxena, 2023). Pew Research Center also found that many people actively try to limit tracking by changing privacy settings, turning off cookies, or using browsers and search engines that collect less information (McClain et al., 2023). To me, this shows that younger people are not necessarily giving up on privacy. They may just be more willing to trade some of it for convenience as long as they still have some control over what is being collected.

I think the biggest concern moving forward is how much control people actually have over their data. I think this is evident in how people still post about their lives on social media, but still try to adjust privacy settings and download VPNs or adblockers. I don’t think companies collecting data is always a bad thing, especially when it’s being used for something the user expects, like recommendations or saving preferences. The problem is when that data is collected in the background, combined with other information, or used for something the person never agreed to. I think companies should be more clear about what they collect, why they collect it, and who they share it with. People should still be careful about what they put online, but I don’t think all of the responsibility should fall on them when so much data collection happens automatically.

**References**

Chaduneli, M., & Saxena, R. (2023, January 27). Do digital natives value their online privacy? Network Readiness Index. [Read article](https://networkreadinessindex.org/do-digital-natives-value-their-online-privacy/)

McClain, C., Faverio, M., Anderson, M., & Park, E. (2023, October 18). How Americans protect their online data. Pew Research Center. [Read article](https://www.pewresearch.org/internet/2023/10/18/how-americans-protect-their-online-data/)`,
    skills: ['Privacy Awareness', 'Research and Citation'],
    reflection:
      'This discussion made me think about how often databases collect information during ordinary activities, even when I am not actively posting anything. I still see the value of recommendations and personalization, but I think people should have a clearer idea of what is collected and more control over it. Using research to support that view made the discussion stronger than just sharing my opinion.',
  },
  {
    id: 'crowdsourcing',
    lesson: 'L13',
    title: 'Crowdsourcing',
    prompt: `Choose two crowdsourcing topics. This post covers its definition and the benefits and opportunities it offers organizations.`,
    response: `**Definition and Basics**

Crowdsourcing is when a large group of people voluntarily contribute ideas, information, or work toward a shared goal, usually through the internet. Instead of relying only on employees or a small group of experts, an organization can make their work public and get help from people outside the organization. This is where the “wisdom of the crowd” comes in since one person may notice something or come up with an idea that someone else would not. When enough people contribute, those different perspectives can come together and make it possible to solve problems/complete projects that would've been harder for one person or organization to handle alone.

**Benefits and Opportunities**

One of the biggest benefits of crowdsourcing is that organizations can get input from a large number of people without having to rely only on their own employees. This can bring in more ideas and different perspectives, while also helping save time and money. Yelp is a good example because it would be unrealistic for the company to send employees to every business listed on the site just to check things like hours, addresses, or whether the business is still open. Instead, users who already visit those businesses can suggest updates themselves. Since many people can contribute at the same time, information can also be collected much faster, and the organization can benefit from knowledge coming from people in different places and with different experiences. Wikipedia is also a good example because people from around the world contribute to and update articles, and years later, it has built up quite the library of information.`,
    skills: ['Crowdsourcing', 'Collaborative Problem Solving'],
    reflection:
      'I used Yelp and Wikipedia because they show how ordinary users can contribute information that would be difficult for one organization to collect alone. The discussion helped me see crowdsourcing as more than just asking people for ideas; it can also be a practical way to keep information updated. At the same time, contributions from many people still need to be checked for accuracy.',
  },
];
