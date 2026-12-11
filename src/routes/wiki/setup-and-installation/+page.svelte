<script>
  import VSC_Extension_Icon from "$lib/assets/setup-and-installation/VSC-extension-icon.png";
  import VSC_Extension_List from "$lib/assets/setup-and-installation/VSC-extension-list.png";
  import VSC_Create_Project from "$lib/assets/setup-and-installation/VSC-create-project.png";
  import VSC_Choose_Build_Tool from "$lib/assets/setup-and-installation/VSC-choose-build-tool.png";
  import Java_Language_Server from "$lib/assets/setup-and-installation/Java-language-server.png";

  import Markdown from "$lib/markdown/Markdown.svelte";
</script>

<h1>Setup and Installation</h1>
<br />

<p>
  This part of the wiki will guide you through setting up a <a
    href="https://gradle.org/"
  >
    Gradle
  </a> project in Visual studio code (VSC).
</p>
<br />

<p>
  If you are using another code editor some parts of this guide won't be
  applicable for you. Some extra resources for that step will be marked with a <b>
    *
  </b>. These will typically be link to external resources but can also be
  alternative solutions.
</p>
<br />

<h3>1. Getting Gradle</h3>
<p>
  Gradle is the project manager that we will be using in the wiki. It helps
  manage dependencies (like SwingSet) and tasks used for publishing, ruining the
  application and generate documentation from your code. But there is no need to
  worry if you don't know how gradle works. There is probably a big chance that
  your favorite code editor already has a good gradle plugin or extension so
  there is no need to start memorizing commands.
</p>
<br />

<section>
  <div>
    <p>
      In VSC on the bar to the left there should be a icon with four squares
    </p>

    <img src={VSC_Extension_Icon} alt="[VSC extension icon]" />

    <p>
      After pressing on the icon or pressing the key combination <b>
        Ctrl + Shift + X
      </b>
      a menu with you installed extensions should show up. In that menu you search
      for
      <b>Java</b>. You should now see this:
    </p>
    <br />

    <p>
      Choose the extension on the picture named: <br />
      <b>Extension Pack for Java</b>
    </p>
    <br />

    <p>
      This will enable you to use features like autocomplete, running the code
      directly from VSC and the ability to use gradle.
    </p>
  </div>
  <div>
    <img
      src={VSC_Extension_List}
      alt="[VSC extension list]"
      style="object-fit: contain;"
    />
  </div>
  <br />

  <p>* [Insert other methods here]</p>
</section>
<br />

<h2>2. Setting up a Gradle project</h2>
<br />

<p>
  After installing the extension we need to create the java project. <br /> You
  do this by pressing <b>Ctrl + Shift + P </b>, then writing:
  <b>"Java: Create"</b>
  and choosing the first option: <b>"&gt; Java: Create Java Project..."</b>
</p>
<img src={VSC_Create_Project} alt="[VSC create project]" />
<br />

<p>After that you choose Gradle</p>
<img src={VSC_Choose_Build_Tool} alt="[VSC choose build tool]" />
<br />

<p>
  Then you find where you want to put your project. After that you choose Groovy
  as your build script DSL and lastly you name it!
</p>
<br />

<h2>3. Importing SwingSet Engine</h2>
<br />

<section>
  <div>
    <p>
      Depending on your installation and naming the exact directory might be
      different from mine. You now need to locate and open the: <b>
        build.gradle
      </b> and open it.
    </p>

    <Markdown file="wiki/setup-and-installation/build-gradle.md" />

    <p>
      When you have found this file you simply add: <b>
        implementation 'io.github.ga1actica:SwingSet:&lt;version&gt;'
      </b>
      inside <b>dependencies &#123; ... &#125;</b>. <br />
      You can find different versions of the library at:
      <a href="https://mvnrepository.com/artifact/io.github.ga1actica/SwingSet">
        https://mvnrepository.com/artifact/io.github.ga1actica/SwingSet
      </a>
    </p>
    <br />

    <p>
      In the same file you will also need to change to <b>
        JavaLanguageVersion.of(25)
      </b>
      instead of <b>JavaLanguageVersion.of(21)</b> since the minimum required java
      version is Java 25
    </p>
    <br />

    <p>
      Lastly you may need to clean the java language server workspace to
      actually load and start downloading the engine. <br /> To do this press
      <b>Ctrl + Shift + P</b>
      and write <b>Java: Clean</b> and choose the option
      <b>&gt; Java: Clean Java Language Server Workspace</b>. <br />
      Then just press <b>Reload and delete</b> to remove old cached files and reload
      the project.
    </p>
    <img src={Java_Language_Server} alt="[Java language server]" />
    <br />

    <p style="padding-bottom: 15rem;">
      Aaannnndddddd... now you are (hopefully) done! You should now be able to
      use the game engine to your hearts desire. Good luck!
    </p>
  </div>
</section>

<style>
  section {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 1rem;
    height: auto;
    min-height: 25rem;
  }

  section > * {
    flex: 1 1 300px;
    min-width: 0;
  }

  img {
    display: block;
    border-radius: 1rem;
    max-width: 100%;
    max-height: 25rem;
    width: auto;
    height: auto;
    object-fit: contain;
    border: 0.1rem solid aliceblue;
    margin: 1rem;
  }
</style>
