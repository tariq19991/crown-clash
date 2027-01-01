using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Diagnostics;
using System.Windows.Forms;

namespace CrownClashSetup
{
    static class Program
    {
        [STAThread]
        static void Main(string[] args)
        {
            bool silent = false;
            string target = null;
            for (int i = 0; i < args.Length; i++)
            {
                string a = args[i];
                if (a == "/S" || a == "--silent" || a == "/silent") silent = true;
                else if (a.StartsWith("/D=")) target = a.Substring(3).Trim('"');
            }
            if (silent)
            {
                if (string.IsNullOrEmpty(target) || target.Trim().Length == 0)
                {
                    target = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Programs\CrownClash");
                }
                SetupForm f = new SetupForm();
                bool ok = f.RunSilent(target);
                Environment.Exit(ok ? 0 : 1);
            }
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new SetupForm());
        }
    }

    class BufferedPanel : Panel
    {
        public BufferedPanel() { this.DoubleBuffered = true; this.ResizeRedraw = true; }
    }

    class SetupForm : Form
    {
        const string APP_NAME = "Crown Clash";
        const string APP_VERSION = "1.0.50";
        const string DEVELOPER = "Tariq Elghol";
        const string CONTACT = "gm@futuresparkjo.com";
        const string PAYLOAD = "payload.zip";

        Color navy = Color.FromArgb(12, 23, 52);
        Color navy2 = Color.FromArgb(24, 42, 88);
        Color gold = Color.FromArgb(242, 185, 59);
        Color goldLight = Color.FromArgb(255, 224, 138);
        Color textCol = Color.FromArgb(232, 241, 255);
        Color dimCol = Color.FromArgb(160, 190, 240);
        Color blueBtn = Color.FromArgb(52, 87, 165);

        BufferedPanel header;
        BufferedPanel footer;
        Panel contentHost;
        PictureBox logoBox;
        Button btnBack, btnNext, btnCancel;
        Panel pageWelcome, pageOptions, pageInstall, pageFinish;
        TextBox txtPath;
        CheckBox chkDesktop, chkStartMenu, chkLaunch;
        ProgressBar bar;
        Label lblStatus, lblFinishInfo;
        Button btnReadme;

        int step = 0;
        bool installing = false;
        bool installDone = false;
        string installedPath = "";

        public SetupForm()
        {
            this.Text = APP_NAME + " " + APP_VERSION + " Setup";
            this.ClientSize = new Size(680, 480);
            this.FormBorderStyle = FormBorderStyle.FixedSingle;
            this.MaximizeBox = false;
            this.StartPosition = FormStartPosition.CenterScreen;
            this.BackColor = navy;
            this.Font = new Font("Segoe UI", 9.5f);
            try { this.Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch (Exception) { }

            BuildHeader();
            BuildFooter();

            contentHost = new Panel();
            contentHost.BackColor = navy;
            this.Controls.Add(contentHost);

            BuildWelcome();
            BuildOptions();
            BuildInstall();
            BuildFinish();

            chkLaunch.Checked = true;
            chkDesktop.Checked = true;
            chkStartMenu.Checked = true;
            GoStep(0);
        }

        protected override void OnLayout(LayoutEventArgs levent)
        {
            base.OnLayout(levent);
            int w = this.ClientSize.Width;
            int h = this.ClientSize.Height;
            if (header != null) header.SetBounds(0, 0, w, 96);
            if (footer != null) footer.SetBounds(0, h - 62, w, 62);
            if (contentHost != null) contentHost.SetBounds(0, 96, w, h - 96 - 62);
        }

        Image LoadEmbeddedImage(string name)
        {
            try
            {
                using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream(name))
                {
                    if (s == null) return null;
                    using (Image tmp = Image.FromStream(s)) { return new Bitmap(tmp); }
                }
            }
            catch (Exception) { return null; }
        }

        Label MakeLabel(string text, int x, int y, int w, int h, float size, bool bold, Color color)
        {
            Label l = new Label();
            l.Text = text;
            l.Bounds = new Rectangle(x, y, w, h);
            l.Font = new Font("Segoe UI", size, bold ? FontStyle.Bold : FontStyle.Regular);
            l.ForeColor = color;
            l.BackColor = Color.Transparent;
            l.AutoSize = false;
            l.UseMnemonic = false;
            return l;
        }

        Button MakeButton(string text, bool primary)
        {
            Button b = new Button();
            b.Text = text;
            b.FlatStyle = FlatStyle.Flat;
            b.FlatAppearance.BorderSize = 0;
            b.Font = new Font("Segoe UI", 10f, FontStyle.Bold);
            b.Size = new Size(110, 34);
            b.Cursor = Cursors.Hand;
            if (primary)
            {
                b.BackColor = gold;
                b.ForeColor = Color.FromArgb(48, 26, 2);
                b.FlatAppearance.MouseOverBackColor = Color.FromArgb(255, 206, 92);
            }
            else
            {
                b.BackColor = blueBtn;
                b.ForeColor = Color.White;
                b.FlatAppearance.MouseOverBackColor = Color.FromArgb(72, 112, 196);
            }
            return b;
        }

        void BuildHeader()
        {
            header = new BufferedPanel();
            header.BackColor = navy;
            header.Paint += delegate(object s, PaintEventArgs e)
            {
                using (LinearGradientBrush br = new LinearGradientBrush(new Rectangle(0, 0, header.Width, header.Height + 1),
                           Color.FromArgb(36, 64, 136), Color.FromArgb(12, 23, 52), LinearGradientMode.Vertical))
                {
                    e.Graphics.FillRectangle(br, 0, 0, header.Width, header.Height);
                }
                using (Pen p = new Pen(gold, 2f)) { e.Graphics.DrawLine(p, 0, header.Height - 1, header.Width, header.Height - 1); }
            };
            this.Controls.Add(header);

            logoBox = new PictureBox();
            logoBox.Bounds = new Rectangle(16, 9, 160, 78);
            logoBox.SizeMode = PictureBoxSizeMode.Zoom;
            logoBox.BackColor = Color.Transparent;
            Image logo = LoadEmbeddedImage("game_logo.png");
            if (logo != null) logoBox.Image = logo;
            header.Controls.Add(logoBox);

            Label title = MakeLabel(APP_NAME + " Setup", 186, 15, 290, 36, 20f, true, goldLight);
            header.Controls.Add(title);
            Label sub = MakeLabel("Card Battle Game  ·  Version " + APP_VERSION, 188, 53, 280, 22, 9.5f, false, textCol);
            header.Controls.Add(sub);
            Label dev = MakeLabel("Developed by " + DEVELOPER + "\n" + CONTACT, 448, 24, 214, 44, 8.5f, false, dimCol);
            dev.TextAlign = ContentAlignment.MiddleRight;
            header.Controls.Add(dev);
        }

        void BuildFooter()
        {
            footer = new BufferedPanel();
            footer.BackColor = Color.FromArgb(10, 19, 44);
            footer.Paint += delegate(object s, PaintEventArgs e)
            {
                using (Pen p = new Pen(Color.FromArgb(90, 120, 185), 1f)) { e.Graphics.DrawLine(p, 0, 0, footer.Width, 0); }
            };
            this.Controls.Add(footer);

            Label credit = MakeLabel(DEVELOPER + "  ·  " + CONTACT, 12, 23, 285, 18, 7.5f, false, dimCol);
            footer.Controls.Add(credit);

            btnBack = MakeButton("< Back", false);
            btnBack.Bounds = new Rectangle(300, 14, 100, 34);
            btnBack.Click += delegate(object s, EventArgs e) { GoStep(0); };
            footer.Controls.Add(btnBack);

            btnNext = MakeButton("Next >", true);
            btnNext.Bounds = new Rectangle(410, 14, 110, 34);
            btnNext.Click += delegate(object s, EventArgs e) { OnNext(); };
            footer.Controls.Add(btnNext);

            btnCancel = MakeButton("Cancel", false);
            btnCancel.Bounds = new Rectangle(530, 14, 110, 34);
            btnCancel.Click += delegate(object s, EventArgs e) { this.Close(); };
            footer.Controls.Add(btnCancel);
        }

        Panel MakePage()
        {
            Panel p = new Panel();
            p.Dock = DockStyle.Fill;
            p.BackColor = navy;
            p.Visible = false;
            contentHost.Controls.Add(p);
            return p;
        }

        void BuildWelcome()
        {
            pageWelcome = MakePage();
            pageWelcome.Controls.Add(MakeLabel("Welcome to " + APP_NAME + " Setup", 14, 6, 640, 32, 15f, true, goldLight));
            pageWelcome.Controls.Add(MakeLabel(
                "Crown Clash is a fast-paced real-time card battle game with 30 cards, 4 Champions, 7 arenas, 8 special events, daily quests and online multiplayer.\r\n\r\nThis wizard will install Crown Clash on your computer. Click Next to continue.",
                14, 44, 640, 76, 10f, false, textCol));

            Panel feat = new Panel();
            feat.Bounds = new Rectangle(14, 126, 640, 116);
            feat.BackColor = navy2;
            Label fl = MakeLabel(
                "• 30 cards: 19 troops & buildings, 4 Champions with special abilities, 7 spells\r\n" +
                "• 7 arenas, Trophy Road and the Legendary League (6 ranks)\r\n" +
                "• 8 special events, daily quests, Pass Royale, 7-day login rewards\r\n" +
                "• Fully offline single-player — Phaser & Cairo font bundled locally\r\n" +
                "• English & Arabic interface · Vs AI · Sandbox · Online 2v2 (Socket.io)",
                12, 10, 616, 96, 9.5f, false, textCol);
            feat.Controls.Add(fl);
            pageWelcome.Controls.Add(feat);

            pageWelcome.Controls.Add(MakeLabel(
                "Version " + APP_VERSION + "   ·   Developer: " + DEVELOPER + "   ·   Contact: " + CONTACT + "\r\n© 2027 " + DEVELOPER + ". All rights reserved.",
                14, 254, 640, 44, 9.5f, true, goldLight));
        }

        void BuildOptions()
        {
            pageOptions = MakePage();
            pageOptions.Controls.Add(MakeLabel("Choose Install Location", 14, 6, 640, 32, 15f, true, goldLight));
            pageOptions.Controls.Add(MakeLabel(
                "Crown Clash will be installed in the folder below. To install in a different folder, click Browse and select another folder.",
                14, 42, 640, 42, 10f, false, textCol));

            txtPath = new TextBox();
            txtPath.Bounds = new Rectangle(14, 92, 500, 26);
            txtPath.BackColor = Color.White;
            txtPath.ForeColor = Color.FromArgb(16, 24, 44);
            txtPath.Font = new Font("Segoe UI", 9.5f);
            txtPath.Text = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Programs\CrownClash");
            pageOptions.Controls.Add(txtPath);

            Button browse = MakeButton("Browse...", false);
            browse.Bounds = new Rectangle(522, 89, 104, 32);
            browse.Font = new Font("Segoe UI", 9f, FontStyle.Bold);
            browse.Click += delegate(object s, EventArgs e)
            {
                using (FolderBrowserDialog dlg = new FolderBrowserDialog())
                {
                    dlg.Description = "Select the folder where Crown Clash will be installed";
                    dlg.ShowNewFolderButton = true;
                    string cur = txtPath.Text.Trim();
                    if (cur.Length > 0 && Directory.Exists(Path.GetDirectoryName(cur))) dlg.SelectedPath = Path.GetDirectoryName(cur);
                    if (dlg.ShowDialog(this) == DialogResult.OK)
                    {
                        txtPath.Text = Path.Combine(dlg.SelectedPath, "CrownClash");
                    }
                }
            };
            pageOptions.Controls.Add(browse);

            pageOptions.Controls.Add(MakeLabel(
                "Required disk space: about 200 MB. A private Node.js runtime is bundled — no separate Node.js installation is needed.",
                14, 126, 640, 20, 8.5f, false, dimCol));

            chkDesktop = new CheckBox();
            chkDesktop.Text = "Create a Desktop shortcut";
            chkDesktop.Bounds = new Rectangle(14, 160, 420, 24);
            chkDesktop.ForeColor = textCol;
            chkDesktop.BackColor = navy;
            chkDesktop.FlatStyle = FlatStyle.Flat;
            pageOptions.Controls.Add(chkDesktop);

            chkStartMenu = new CheckBox();
            chkStartMenu.Text = "Create a Start Menu shortcut";
            chkStartMenu.Bounds = new Rectangle(14, 190, 420, 24);
            chkStartMenu.ForeColor = textCol;
            chkStartMenu.BackColor = navy;
            chkStartMenu.FlatStyle = FlatStyle.Flat;
            pageOptions.Controls.Add(chkStartMenu);

            chkLaunch = new CheckBox();
            chkLaunch.Text = "Launch Crown Clash after setup";
            chkLaunch.Bounds = new Rectangle(14, 220, 420, 24);
            chkLaunch.ForeColor = textCol;
            chkLaunch.BackColor = navy;
            chkLaunch.FlatStyle = FlatStyle.Flat;
            pageOptions.Controls.Add(chkLaunch);

            pageOptions.Controls.Add(MakeLabel(
                "Click Install to begin. The game runs locally at http://localhost:3000 and opens in its own app window (Edge/Chrome app mode). Keep the minimized 'Crown Clash Server' window open while playing.",
                14, 258, 640, 44, 8.5f, false, dimCol));
        }

        void BuildInstall()
        {
            pageInstall = MakePage();
            pageInstall.Controls.Add(MakeLabel("Installing " + APP_NAME, 14, 6, 640, 32, 15f, true, goldLight));
            pageInstall.Controls.Add(MakeLabel("Please wait while Crown Clash is being installed on your computer.", 14, 46, 640, 24, 10f, false, textCol));
            bar = new ProgressBar();
            bar.Bounds = new Rectangle(14, 90, 640, 24);
            bar.Minimum = 0;
            bar.Maximum = 100;
            bar.Style = ProgressBarStyle.Continuous;
            pageInstall.Controls.Add(bar);
            lblStatus = MakeLabel("Preparing installation...", 14, 126, 640, 20, 8.5f, false, dimCol);
            pageInstall.Controls.Add(lblStatus);
            pageInstall.Controls.Add(MakeLabel(
                "Extracting game files, assets, the bilingual interface and the bundled Node.js runtime. This may take a moment.",
                14, 158, 640, 40, 9f, false, textCol));
        }

        void BuildFinish()
        {
            pageFinish = MakePage();
            pageFinish.Controls.Add(MakeLabel(APP_NAME + " has been installed successfully!", 14, 6, 640, 32, 15f, true, goldLight));
            lblFinishInfo = MakeLabel("", 14, 48, 640, 170, 9.5f, false, textCol);
            pageFinish.Controls.Add(lblFinishInfo);

            btnReadme = MakeButton("View User Guide", false);
            btnReadme.Bounds = new Rectangle(14, 232, 150, 34);
            btnReadme.Font = new Font("Segoe UI", 9.5f, FontStyle.Bold);
            btnReadme.Click += delegate(object s, EventArgs e) { OpenReadme(); };
            pageFinish.Controls.Add(btnReadme);

            pageFinish.Controls.Add(MakeLabel(
                "Developer: " + DEVELOPER + "   ·   " + CONTACT,
                180, 240, 470, 22, 9f, true, goldLight));
        }

        public bool RunSilent(string target)
        {
            txtPath.Text = target;
            chkDesktop.Checked = true;
            chkStartMenu.Checked = true;
            chkLaunch.Checked = false;
            try { target = Path.GetFullPath(Environment.ExpandEnvironmentVariables(target)); }
            catch (Exception) { return false; }
            Install(target);
            return installDone;
        }

        void GoStep(int s)
        {
            step = s;
            pageWelcome.Visible = (s == 0);
            pageOptions.Visible = (s == 1);
            pageInstall.Visible = (s == 2);
            pageFinish.Visible = (s == 3);
            btnBack.Visible = (s == 1);
            btnNext.Visible = (s == 0 || s == 1 || s == 3);
            btnCancel.Visible = (s == 0 || s == 1);
            if (s == 0) btnNext.Text = "Next >";
            else if (s == 1) btnNext.Text = "Install";
            else if (s == 3) btnNext.Text = "Finish";
            btnNext.Enabled = true;
            btnBack.Enabled = true;
        }

        void OnNext()
        {
            if (step == 0) { GoStep(1); }
            else if (step == 1) { BeginInstall(); }
            else if (step == 3) { FinishAndClose(); }
        }

        void BeginInstall()
        {
            string target = txtPath.Text.Trim();
            if (target.Length == 0)
            {
                MessageBox.Show(this, "Please choose an installation folder.", APP_NAME + " Setup", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                return;
            }
            try { target = Path.GetFullPath(Environment.ExpandEnvironmentVariables(target)); }
            catch (Exception ex)
            {
                MessageBox.Show(this, "The installation folder is not valid:\r\n" + ex.Message, APP_NAME + " Setup", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                return;
            }
            txtPath.Text = target;
            installing = true;
            GoStep(2);
            btnBack.Visible = false; btnNext.Visible = false; btnCancel.Visible = false;
            Application.DoEvents();
            Install(target);
            installing = false;
            if (installDone)
            {
                FillFinishInfo();
                GoStep(3);
            }
            else
            {
                GoStep(1);
            }
        }

        void Install(string target)
        {
            installDone = false;
            installedPath = target;
            try
            {
                Directory.CreateDirectory(target);
                bar.Value = 0;
                lblStatus.Text = "Preparing installation...";
                Application.DoEvents();

                using (Stream res = Assembly.GetExecutingAssembly().GetManifestResourceStream(PAYLOAD))
                {
                    if (res == null) throw new Exception("The installation payload is missing from the setup file.");
                    using (ZipArchive zip = new ZipArchive(res, ZipArchiveMode.Read))
                    {
                        int total = zip.Entries.Count;
                        if (total < 1) total = 1;
                        int idx = 0;
                        string rootFull = Path.GetFullPath(target);
                        if (!rootFull.EndsWith(Path.DirectorySeparatorChar.ToString())) rootFull += Path.DirectorySeparatorChar;
                        foreach (ZipArchiveEntry entry in zip.Entries)
                        {
                            idx++;
                            string rel = entry.FullName.Replace('/', Path.DirectorySeparatorChar);
                            string dest = Path.GetFullPath(Path.Combine(target, rel));
                            if (!dest.StartsWith(rootFull, StringComparison.OrdinalIgnoreCase) && !dest.Equals(Path.GetFullPath(target), StringComparison.OrdinalIgnoreCase))
                                continue;
                            if (rel.EndsWith(Path.DirectorySeparatorChar.ToString()))
                            {
                                Directory.CreateDirectory(dest);
                            }
                            else
                            {
                                string dir = Path.GetDirectoryName(dest);
                                if (!string.IsNullOrEmpty(dir)) Directory.CreateDirectory(dir);
                                entry.ExtractToFile(dest, true);
                            }
                            if (idx % 2 == 0 || idx == total)
                            {
                                bar.Value = Math.Min(100, (int)(idx * 100.0 / total));
                                lblStatus.Text = "Extracting: " + entry.FullName;
                                Application.DoEvents();
                            }
                        }
                    }
                }
                bar.Value = 100;
                lblStatus.Text = "Creating shortcuts...";
                Application.DoEvents();

                string bat = Path.Combine(target, "Launch Crown Clash.bat");
                string icon = Path.Combine(target, "app.ico");
                if (chkDesktop.Checked)
                {
                    CreateShortcut(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), "Crown Clash.lnk"),
                        bat, target, icon, "Crown Clash " + APP_VERSION);
                }
                if (chkStartMenu.Checked)
                {
                    string programs = Environment.GetFolderPath(Environment.SpecialFolder.Programs);
                    CreateShortcut(Path.Combine(programs, "Crown Clash.lnk"), bat, target, icon, "Crown Clash " + APP_VERSION);
                    string uninstall = Path.Combine(target, "Uninstall Crown Clash.bat");
                    if (File.Exists(uninstall))
                    {
                        CreateShortcut(Path.Combine(programs, "Uninstall Crown Clash.lnk"), uninstall, target, icon, "Uninstall Crown Clash");
                    }
                }
                lblStatus.Text = "Installation complete.";
                Application.DoEvents();
                installDone = true;
            }
            catch (Exception ex)
            {
                MessageBox.Show(this, "Installation failed:\r\n" + ex.Message, APP_NAME + " Setup", MessageBoxButtons.OK, MessageBoxIcon.Error);
                installDone = false;
            }
        }

        void CreateShortcut(string lnkPath, string targetPath, string workingDir, string iconPath, string description)
        {
            try
            {
                Type shellType = Type.GetTypeFromProgID("WScript.Shell");
                if (shellType == null) return;
                object shell = Activator.CreateInstance(shellType);
                object shortcut = shellType.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, shell, new object[] { lnkPath });
                Type scType = shortcut.GetType();
                scType.InvokeMember("TargetPath", BindingFlags.SetProperty, null, shortcut, new object[] { targetPath });
                scType.InvokeMember("WorkingDirectory", BindingFlags.SetProperty, null, shortcut, new object[] { workingDir });
                if (File.Exists(iconPath)) scType.InvokeMember("IconLocation", BindingFlags.SetProperty, null, shortcut, new object[] { iconPath + ",0" });
                scType.InvokeMember("Description", BindingFlags.SetProperty, null, shortcut, new object[] { description });
                scType.InvokeMember("Save", BindingFlags.InvokeMethod, null, shortcut, null);
            }
            catch (Exception) { }
        }

        void FillFinishInfo()
        {
            string shortcuts = "";
            if (chkDesktop.Checked) shortcuts += "Desktop shortcut: Crown Clash\r\n";
            if (chkStartMenu.Checked) shortcuts += "Start Menu shortcut: Crown Clash\r\n";
            lblFinishInfo.Text =
                APP_NAME + " " + APP_VERSION + " is now installed in:\r\n" + installedPath + "\r\n\r\n" + shortcuts +
                "\r\nTo play, open the 'Crown Clash' shortcut (or run 'Launch Crown Clash.bat' in the installation folder).\r\n" +
                "It starts the local game server and opens the game in its own app window (Edge/Chrome app mode; default browser as fallback).\r\n\r\n" +
                "A full installation and playing guide is included as README.md in the installation folder.\r\n" +
                "Developer: " + DEVELOPER + "   ·   Contact: " + CONTACT;
        }

        void OpenReadme()
        {
            try
            {
                string readme = Path.Combine(installedPath, "README.md");
                if (File.Exists(readme)) Process.Start(new ProcessStartInfo(readme) { UseShellExecute = true });
                else MessageBox.Show(this, "README.md was not found in the installation folder.", APP_NAME, MessageBoxButtons.OK, MessageBoxIcon.Information);
            }
            catch (Exception ex)
            {
                MessageBox.Show(this, "Could not open the user guide:\r\n" + ex.Message, APP_NAME, MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }

        void LaunchGame()
        {
            try
            {
                string bat = Path.Combine(installedPath, "Launch Crown Clash.bat");
                if (File.Exists(bat))
                {
                    ProcessStartInfo psi = new ProcessStartInfo();
                    psi.FileName = bat;
                    psi.WorkingDirectory = installedPath;
                    psi.UseShellExecute = true;
                    psi.WindowStyle = ProcessWindowStyle.Normal;
                    Process.Start(psi);
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show(this, "Could not launch Crown Clash:\r\n" + ex.Message, APP_NAME, MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }

        void FinishAndClose()
        {
            if (chkLaunch.Checked) LaunchGame();
            this.Close();
        }

        protected override void OnFormClosing(FormClosingEventArgs e)
        {
            if (installing) { e.Cancel = true; return; }
            base.OnFormClosing(e);
        }
    }
}
