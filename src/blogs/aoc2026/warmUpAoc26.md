---
title: "Advent of Cyber 2026: Warm-Up — Snow Trail (Case File 02-B)"
date: "2026-12-03"
excerpt: "Kicking off TryHackMe's Advent of Cyber 2026 with the Snow Trail warm-up room: triaging five recovered breach evidence files in Digital Forensics Lab Case File 02-B to uncover the attacker's trail."
coverImage: "/images/Blogs/Aoc'2026/WarmUp/Screenshot From 2026-12-03 15-04-37.png"
headerImage: "/images/Blogs/Aoc'2026/WarmUp/Screenshot From 2026-12-03 15-04-37.png"
tags: ["CTF", "Cybersecurity", "TryHackMe", "Digital Forensics", "Walkthrough"]
series: "Advent of Cyber 2026"
---

The holiday season is back, and so is **TryHackMe's Advent of Cyber 2026**! To kick things off, I completed the **Snow Trail** warm-up room — and the biggest milestone right away is the **graphics and interactivity**. It genuinely feels like playing a video game: you can move around using your keys, interact with the room (even make a drink!), and work through a hands-on digital forensics investigation.

---

## ❄️ Case Briefing: Wareville & TBFC Breach

> **Case Briefing:** Wareville's gone quiet, too quiet. The streets are empty, the shops are deserted, and there isn't a single soul in sight. Something drew everyone away while they slept, and by the time the sun came up, a breach had hit the TBFC offices.
>
> Now you're the only one left to deal with it. Your digital assistant has pulled the evidence together and is sending it your way, one piece at a time. Five clues, hidden inside, waiting to be found.

![Case File 02-B Briefing](/images/Blogs/Aoc'2026/WarmUp/Screenshot%20From%202026-12-03%2015-07-39.png)

### 🎯 Objective
Read each task carefully, choose the right device to process the evidence, and add all **5 clues** to the case file:
1. **Attack started**
2. **Geolocation**
3. **IP Address**
4. **Alias**
5. **Device Serial Number**

---

## 🕵️ Task Walkthrough

### Task 1: Repairing 4K Footage 🎥
- **Evidence:** A corrupted **4K video footage** file received in the first email.
- **Process:**
  1. Sent the evidence file from the **Phone** to a compatible device — the **Workstation**.
  2. Clicked **Process** on the Workstation to repair the 4K footage.
  3. Once **Repair Complete** appeared, added the recovered finding to the **Case File** as the **first clue**.

### Task 2: Searching the Network Log 🌐
- **Evidence:** A command/query from the second email to search the network logs.
- **Process:**
  1. Copied the command from the email and pasted it into the system that runs **24/7** in the office — the **Server Terminal**.
  2. Ran the command to extract the attacker's **IP Address**.
  3. Added the **IP Address** to the **Case File** as the **second clue**.

### Task 3: Recovering a Browser Profile 💻
- **Evidence:** A browser profile stored on a damaged computer in the **Meeting Room**.
- **Process:**
  1. Picked up the **Laptop** from the desk and walked over to the **Meeting Room**.
  2. Placed the **Laptop** on the table next to the damaged computer, which automatically connected the two systems.
  3. Clicked **Recover** on the Laptop to extract the browser profile and add it to the **Case File** as the **third clue**.

### Task 4: Restoring an Evidence Image 🖼️
- **Evidence:** A corrupted/damaged evidence image from the fourth email.
- **Process:**
  1. Sent the evidence image to the **Desktop** for restoration.
  2. Opened the image on the **Desktop** and clicked **Process**.
  3. Once the repair completed, added the restored image to the **Case File** as the **fourth clue**.

### Task 5: QR Code Trap & Disconnecting IoT Devices 📡
- **Evidence:** A **QR code** placed on the table.
- **Plot Twist & Process:**
  1. Scanned the **QR code** on the table — and unexpectedly discovered that the final email had actually been sent by the **hacker**!
  2. To contain the threat, tracked down all **IoT devices** connected to the office Wi-Fi and disconnected them:
     - **Printer**
     - **Music Player**
     - **Thermostat**
  3. Disconnecting all three rogue IoT devices wrapped up the lab!

---

## 🏁 Room Complete!

With all five clues recovered and added to Case File 02-B, the **Snow Trail** warm-up room is complete!

![Snow Trail Room Complete](/images/Blogs/Aoc'2026/WarmUp/Screenshot%20From%202026-12-03%2015-25-51.png)

### 🔑 Key Takeaways
* **Immersive Format:** Moving around the lab, interacting with objects, and triaging evidence across devices makes the forensics workflow feel like a full game.
* **Evidence Triage Matters:** Matching each artifact (4K footage on the Workstation, logs on the Server Terminal, browser profile via the Laptop, and damaged images on the Desktop) is essential to process evidence cleanly.
* **Verify & Contain:** Always watch out for spoofed/attacker-sent instructions (like the QR code twist) and isolate compromised IoT devices on the network quickly.
