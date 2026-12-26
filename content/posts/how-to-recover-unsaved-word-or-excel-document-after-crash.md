---
title: "How to Recover an Unsaved Word or Excel File After a Sudden Crash"
description: "Find Word and Excel AutoRecover files safely after a crash, check Microsoft 365 recovery panes and version history, and avoid overwriting the best copy."
date: "2026-12-26"
category: "How-To"
slug: "how-to-recover-unsaved-word-or-excel-document-after-crash"
keywords:
  - recover unsaved Word document after crash
  - recover unsaved Excel file
  - Office AutoRecover location Windows
  - restore unsaved Microsoft 365 document
takeaways:
  - Reopen the same Office app first and inspect Document Recovery or Recover Unsaved Workbooks.
  - Save any recovered version under a new name before comparing it with cloud or AutoRecover copies.
  - AutoRecover is not guaranteed; turn on AutoSave for supported cloud files and keep independent backups.
faqs:
  - question: "Where does Word store AutoRecover files?"
    answer: "Word's AutoRecover location depends on the app version and platform. Check Word Options under Save for the configured path, then use the Document Recovery pane or Microsoft's current recovery instructions."
  - question: "How do I recover an unsaved Excel workbook?"
    answer: "Reopen Excel and look for Document Recovery, or use File → Info → Manage Workbook → Recover Unsaved Workbooks where available. Save a found copy under a new name immediately."
  - question: "Can I recover a document if AutoRecover was turned off?"
    answer: "Possibly, if a cloud version, temporary copy, or backup exists, but recovery is not guaranteed. Avoid repeatedly writing to the same drive if the file is important and seek professional recovery advice for critical data."
  - question: "Is AutoSave the same as AutoRecover?"
    answer: "No. AutoSave continuously saves supported files stored in OneDrive or SharePoint, while AutoRecover periodically keeps recovery information for unexpected closures. Neither replaces a separate backup."
---

A crash does not always mean the last version of a Word document or Excel workbook is gone. Microsoft 365 may show a Document Recovery pane, OneDrive or SharePoint may have a recent version, or Office may have an AutoRecover copy. But recovery is not guaranteed, and repeatedly saving new files over the same location can make it harder to identify the best version.

Start with the Office application and account you were using. Save every recovered copy under a new filename before comparing versions. Menu labels vary by Office version, Windows or Mac, and subscription status; use the current Microsoft support documentation if the menu names differ.

## Reopen the app and check recovery

Open Word or Excel again. If Office detected an abnormal close, the **Document Recovery** pane may appear on the left with one or more files. Open the newest candidate and inspect the content, then use **Save As** to create a separate copy. Do not immediately overwrite the original filename; you may want to compare recovered versions.

In Excel, check **File → Info → Manage Workbook → Recover Unsaved Workbooks** if that option is available. In Word, look under **File → Info → Manage Document** or **Recover Unsaved Documents** depending on the release. Save the recovered document to a known folder, then verify tables, formulas, comments, tracked changes, and formatting.

If the recovery pane is empty, do not assume there are no other copies. Check OneDrive, SharePoint, or the document's normal folder next. Avoid downloading an “Office recovery tool” from an unknown website; tools that claim guaranteed recovery may expose your files or install unwanted software.

## Check AutoRecover settings and locations

In Word or Excel for Windows, open **File → Options → Save** and look for the AutoRecover file location and save interval. The field shows where that installation stores recovery data. Paths vary by version and account configuration; do not rely on a single hard-coded folder from an old tutorial. You can copy the displayed path into File Explorer and inspect it.

On a Mac, check the app's recovery pane and Microsoft's current steps for the installed Office version. Recovery file locations differ across releases and can be hidden system folders. Avoid moving or deleting files in Library or temporary directories until you have copied any plausible recovery file and confirmed it opens.

If you find a file with an unfamiliar extension, make a copy before opening. Use Word or Excel's **Open** dialog and select the appropriate file type if necessary. Do not rename the only copy. A recovery fragment may contain less work than the timestamp suggests, so compare several candidates.

## Restore a cloud version

If the document was stored in OneDrive or SharePoint, open it from the account and location where it was saved. Use **Version history** to inspect earlier revisions and restore or download a copy. Version history options depend on account, library settings, and organization policy. Save a separate copy before restoring a prior version if newer edits might still be useful.

AutoSave works for supported files stored in OneDrive or SharePoint while signed in and connected. It is not the same as AutoRecover, which is intended to preserve recovery information after an unexpected close. A cloud sync icon can also indicate pending sync; wait for sync to complete before shutting down or switching accounts.

If you used a work or school account, your organization's retention policies may affect availability. Ask the IT administrator about a restore before creating many versions or clearing local caches. Do not move company files into a personal cloud account to “rescue” them without authorization.

## Look for a backup or previous copy

Check File Explorer's normal folder for a file with a similar name, a temporary extension, or a duplicate created around the crash time. Sort by **Date modified**, but use timestamps as clues rather than proof. Check the Windows Recycle Bin and any backup software you intentionally configured. On macOS, check Time Machine if it was set up before the incident.

For a file that has value beyond the cost of recreating it, stop writing unnecessary data to the same disk if no copy is obvious. This matters most if you suspect disk failure or deletion; overwriting can reduce recovery chances. For business-critical data, consult a reputable data-recovery professional rather than installing several utilities onto the affected drive.

## If Office crashes repeatedly

After you have preserved the document, update Office and Windows or macOS through official channels. Open Office in safe mode only using Microsoft's documented steps if an add-in is suspected, and test with a copy. Disable an add-in only after identifying it; do not remove system components or edit the registry based on generic crash advice.

Check available disk space and the file's location. A nearly full drive, cloud sync conflict, damaged workbook, or unstable add-in can cause repeated problems. If only one workbook crashes, create a copy and use Office's repair or open-and-repair guidance. Avoid opening a critical original repeatedly if each attempt modifies it.

## Set up recovery before the next crash

In Word and Excel, confirm AutoRecover is enabled and set an interval that suits your work. A 5- or 10-minute interval is a reasonable starting point for many workflows, but it does not mean every keystroke is protected. Keep AutoRecover files on the local device if that option is appropriate and allowed by your data policy.

For supported documents, use AutoSave with OneDrive or SharePoint and verify the sync status. Keep a separate backup using Windows File History, OneDrive backup, Time Machine, or an organization's managed system. A synchronized folder can replicate accidental deletion, so it is not always a substitute for a versioned backup.

### Recovery checklist

- [ ] Reopen the same Office app and inspect its recovery pane.
- [ ] Save each candidate under a new name before comparing.
- [ ] Check the app's configured AutoRecover location and cloud version history.
- [ ] Inspect existing backups or previous versions, not random repair downloads.
- [ ] Preserve the original and confirm formulas, formatting, and recent edits.
- [ ] Enable tested recovery and backup settings for future work.

## When recovery is not available

Office cannot reconstruct work that was never saved or captured by AutoRecover, cloud sync, or a backup. If none of those copies exist, the missing content may need to be recreated. Be wary of services that promise guaranteed recovery in exchange for an upfront fee or ask for your Microsoft password.

Once you recover a usable file, store it in a known location and make an independent backup. AutoRecover, AutoSave, and version history each cover different failure modes; using them together is more reliable than trusting one feature to save every edit.
