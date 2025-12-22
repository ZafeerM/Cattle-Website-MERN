import React from "react";
import pic1 from "../assets/sampleimg.jpg";
import { motion } from "framer-motion";

const Level3WhileInVIew = () => {
  return (
    <>
      <p>
        <br></br>
        <br></br>
      </p>

      <p className="text-xl font-bold">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text ever
        since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book. It has survived not only five
        centuries, but also the leap into electronic typesetting, remaining
        essentially unchanged.
        <br /> It was popularised in the 1960s with the release of Letraset
        sheets containing Lorem Ipsum passages, and more recently with desktop
        publishing software like Aldus PageMaker including versions of Lorem
        Ipsum. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
        imperdiet eu lectus nec fermentum. Nullam porttitor dolor a mi
        consectetur semper. Duis et aliquam nibh, quis aliquet ligula. Praesent
        semper sem id nunc posuere, et auctor magna tempor. Sed imperdiet turpis
        a est tempor ullamcorper. Sed accumsan mauris eu auctor congue. Fusce ut
        elementum eros, eget elementum purus. Etiam et felis non urna malesuada
        facilisis eu nec dui. Curabitur sed pellentesque arcu. Aenean nisi
        libero, facilisis eu dolor nec, placerat elementum tortor. Duis placerat
        tempor sapien, eu molestie enim. Sed egestas bibendum nisi at blandit.
        Ut sodales massa ante, nec porta dolor dignissim imperdiet. Suspendisse
        euismod turpis quis imperdiet tempor. Maecenas auctor nunc sit amet
        <br />
        lorem porta egestas et vitae arcu. Pellentesque non neque vel nunc
        auctor venenatis. Vestibulum libero elit, facilisis auctor varius
        pulvinar, scelerisque ac turpis. Duis in scelerisque risus, vehicula
        pharetra lectus. Nunc porttitor, ipsum ac mattis sodales, purus diam
        iaculis nulla, non feugiat sapien orci nec diam. Phasellus faucibus eu
        lorem sed finibus. Vivamus id sapien eros. Nullam nisl leo, sodales ac
        ligula nec, feugiat venenatis lectus. Vivamus nibh libero, imperdiet
        bibendum gravida ac, lacinia iaculis orci. Nam ac neque ac erat faucibus
        viverra. Nunc porta est quis ornare tempor. Ut egestas metus elit, a
        consectetur turpis pulvinar quis. Aenean cursus nulla non nisl vehicula,
        accumsan viverra velit volutpat. Maecenas tristique hendrerit purus ut
        porta. Sed semper molestie orci, id finibus lorem porta nec. Phasellus
        <br />
        feugiat arcu at lacus malesuada mollis. Proin nec rutrum eros. Aliquam
        scelerisque in risus id pharetra. Proin hendrerit ultrices lectus, sed
        euismod risus tristique ut. Donec pharetra hendrerit libero. Donec vitae
        luctus augue. Praesent tristique libero ornare dui scelerisque, vitae
        vestibulum diam ornare. Nulla facilisi. Ut tempor sapien ac eros
        eleifend, sollicitudin rutrum tellus consequat. Maecenas sit amet ante
        sed ex placerat congue. Donec dui quam, bibendum at iaculis ut,
        convallis ut magna. Suspendisse euismod tincidunt ex eu rutrum. Sed non
        nunc vel tortor porttitor accumsan non ut ligula. Proin eu enim eu nulla
        <br />
        vestibulum efficitur ut vel tellus. Quisque egestas feugiat vulputate.
        Donec eleifend justo metus, at elementum risus faucibus nec. In hac
        habitasse platea dictumst. Interdum et malesuada fames ac ante ipsum
        primis in faucibus. Etiam luctus nec quam eu ultrices. Donec et mauris
        et nisi molestie commodo at et dolor. Aliquam suscipit finibus ultrices.
        Class aptent taciti sociosqu ad litora torquent per conubia nostra, per
        inceptos himenaeos. Nam nec ante nec turpis sollicitudin rhoncus. Fusce
        fermentum mattis ipsum, non aliquam mauris posuere in. Pellentesque
        lacus risus, volutpat et velit sit amet, efficitur egestas nisl. Fusce
        sodales porta enim, at scelerisque odio facilisis ut. In ut volutpat
        eros. Etiam sit amet condimentum enim. Maecenas at aliquet lectus. Fusce
      </p>

      {/*  */}
      <motion.img
        src={pic1}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 2 }}
      />

      <p className="text-xl font-bold">
        <br />
        in velit ut nisl feugiat finibus ut non mauris. Phasellus aliquet ex
        eget ultricies aliquet. Suspendisse potenti. Donec elementum rutrum
        elementum. Vivamus varius felis ut ligula maximus, id ullamcorper purus
        dapibus. Quisque eget elit non elit placerat lacinia quis ac ex. Duis
        mollis turpis at nisi vehicula viverra. Integer quis dictum diam. Sed
        sed sagittis nisi, eu molestie libero. Orci varius natoque penatibus et
        magnis dis parturient montes, nascetur ridiculus mus. Donec ac mattis
        metus. Ut sit amet nulla id turpis aliquam lacinia at eu risus.
        Pellentesque vel erat a dolor varius malesuada. In magna lorem, dictum
        <br />
        eget orci sed, mattis porttitor dui. Nullam vel fringilla erat. Aliquam
        suscipit tincidunt dui, nec aliquet est vehicula quis. Praesent laoreet
        tincidunt orci a rutrum. Cras vestibulum arcu ac est dictum pharetra.
        Class aptent taciti sociosqu ad litora torquent per conubia nostra, per
        inceptos himenaeos. Morbi nulla lectus, facilisis euismod ultricies id,
        elementum tristique ex. Sed commodo est a lacus dictum, faucibus pretium
        est semper. Donec id molestie lectus. In vel blandit libero. Integer
        <br />
        elementum, turpis vitae porta elementum, augue sem ultrices diam, ut
        tempor dolor risus sit amet urna. Proin quam tortor, pellentesque at
        ornare a, hendrerit elementum elit. Integer pretium orci pharetra lorem
        hendrerit dictum. Ut malesuada tempus arcu a hendrerit. Quisque id leo
        nibh. Donec non bibendum turpis, in euismod dolor. Nulla facilisi.
        Maecenas pretium nulla quis augue interdum eleifend. Duis sagittis,
        lectus et viverra mollis, sapien sem hendrerit urna, quis pharetra purus
        diam vitae ipsum. Integer bibendum auctor erat, sed elementum lorem
        cursus sit amet. Suspendisse potenti. Quisque odio neque, tempus ut
        pulvinar vitae, efficitur sit amet metus. Vivamus efficitur nunc ut eros
        vulputate, ac pellentesque leo accumsan. Donec nec dolor blandit,
        laoreet risus sit amet, euismod erat. Maecenas bibendum, sem sed congue
        rhoncus, odio eros pretium nunc, sit amet porttitor lacus orci vel ante.
        <br />
        Aliquam elementum, quam sed mollis rutrum, nisi ante condimentum ante,
        id fermentum odio diam in magna. Pellentesque at velit nec tellus
        dapibus semper. Nulla nisl nibh, auctor id luctus nec, faucibus vitae
        felis. Nulla id dolor erat. Donec tempus, enim nec fringilla vulputate,
        dui velit tempor nulla, ut mattis massa felis at arcu. Vestibulum sit
        amet ante nisi. Nam fringilla leo lacus, sit amet posuere ipsum
        tincidunt sit amet. Proin ultricies nibh quis odio lacinia vehicula.
        Fusce pretium ante ut justo fringilla blandit. Sed fringilla venenatis
        massa. Nunc sed auctor mi. Nam ligula diam, ultricies sagittis nunc
        vitae, hendrerit varius erat. Curabitur ullamcorper purus eu ex porta,
        in sodales libero dapibus. Quisque est dolor, ullamcorper eget libero
        <br />
        nec, tempor mattis nunc. Quisque cursus interdum purus nec dignissim.
        Curabitur sem felis, vestibulum maximus nibh nec, placerat consequat
        quam. Sed non eros eget massa mattis accumsan non vel erat. Phasellus a
        nibh pellentesque, ornare odio nec, dictum odio. Morbi pulvinar
        malesuada faucibus. Suspendisse at tortor venenatis, semper ipsum ut,
        ornare ligula. Proin convallis at turpis id vulputate. Aenean in augue
        porta, rhoncus velit ac, consectetur tortor. Vivamus tincidunt urna non
        nisi porta, sodales posuere arcu luctus. Praesent mollis risus dictum
        velit vehicula sollicitudin.
        <br />
        elementum, turpis vitae porta elementum, augue sem ultrices diam, ut
        tempor dolor risus sit amet urna. Proin quam tortor, pellentesque at
        ornare a, hendrerit elementum elit. Integer pretium orci pharetra lorem
        hendrerit dictum. Ut malesuada tempus arcu a hendrerit. Quisque id leo
        nibh. Donec non bibendum turpis, in euismod dolor. Nulla facilisi.
        Maecenas pretium nulla quis augue interdum eleifend. Duis sagittis,
        lectus et viverra mollis, sapien sem hendrerit urna, quis pharetra purus
        diam vitae ipsum. Integer bibendum auctor erat, sed elementum lorem
        cursus sit amet. Suspendisse potenti. Quisque odio neque, tempus ut
        pulvinar vitae, efficitur sit amet metus. Vivamus efficitur nunc ut eros
        vulputate, ac pellentesque leo accumsan. Donec nec dolor blandit,
        laoreet risus sit amet, euismod erat. Maecenas bibendum, sem sed congue
        rhoncus, odio eros pretium nunc, sit amet porttitor lacus orci vel ante.
        <br />
        Aliquam elementum, quam sed mollis rutrum, nisi ante condimentum ante,
        id fermentum odio diam in magna. Pellentesque at velit nec tellus
        dapibus semper. Nulla nisl nibh, auctor id luctus nec, faucibus vitae
        felis. Nulla id dolor erat. Donec tempus, enim nec fringilla vulputate,
        dui velit tempor nulla, ut mattis massa felis at arcu. Vestibulum sit
        amet ante nisi. Nam fringilla leo lacus, sit amet posuere ipsum
        tincidunt sit amet. Proin ultricies nibh quis odio lacinia vehicula.
        Fusce pretium ante ut justo fringilla blandit. Sed fringilla venenatis
        massa. Nunc sed auctor mi. Nam ligula diam, ultricies sagittis nunc
        vitae, hendrerit varius erat. Curabitur ullamcorper purus eu ex porta,
        in sodales libero dapibus. Quisque est dolor, ullamcorper eget libero
        <br />
        nec, tempor mattis nunc. Quisque cursus interdum purus nec dignissim.
        Curabitur sem felis, vestibulum maximus nibh nec, placerat consequat
        quam. Sed non eros eget massa mattis accumsan non vel erat. Phasellus a
        nibh pellentesque, ornare odio nec, dictum odio. Morbi pulvinar
        malesuada faucibus. Suspendisse at tortor venenatis, semper ipsum ut,
        ornare ligula. Proin convallis at turpis id vulputate. Aenean in augue
        porta, rhoncus velit ac, consectetur tortor. Vivamus tincidunt urna non
        nisi porta, sodales posuere arcu luctus. Praesent mollis risus dictum
        velit vehicula sollicitudin.
      </p>
    </>
  );
};

export default Level3WhileInVIew;
