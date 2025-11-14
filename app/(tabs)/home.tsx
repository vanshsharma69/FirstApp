import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* ------------------ SECTION 1: FASHION SALE ------------------ */}
      <View style={styles.bannerWrapper}>
        <Image
          source={{
            uri: "https://imgs.search.brave.com/bFA7bR_5CLdck_7yYVjytP22kYLPRU17jaIjMPYXXKo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjIv/MzEzLzE4Mi9zbWFs/bC9iZWF1dGlmdWwt/d29tYW4td2Vhcmlu/Zy1zdW5nbGFzc2Vz/LWdlc3R1cmluZy13/aXRoLWhhbmRzLWZh/c2hpb24tY3JvcHBl/ZC12aWV3LXJlZC1i/YWNrZ3JvdW5kLXBo/b3RvLmpwZw",
          }}
          style={styles.bannerImage}
        />

        <View style={styles.bannerTextBox}>
          <Text style={styles.bannerTitle}>Fashion sale</Text>

          <TouchableOpacity style={styles.checkBtn}>
            <Text style={styles.checkBtnText}>Check</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ------------------ SECTION 2: STREET CLOTHES + SALE ------------------ */}
      <View style={styles.sectionWrapper}>
        <Image
          source={{
            uri: "https://imgs.search.brave.com/OBvXkeiq33LQnwnVV-UsgdNLi4l-irXcyJ4i3CpV6xk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA0LzYzLzc0LzU0/LzM2MF9GXzQ2Mzc0/NTQ3Nl9mUTZFS0Vm/b2ZQUW9YbXY0OUFN/TlhjUlVQc1ZWVjNM/TC5qcGc",
          }}
          style={styles.topWideImage}
        />

        <Text style={styles.heading}>Sale</Text>
        <Text style={styles.subHeading}>Super summer sale</Text>

        {/* PRODUCT SLIDER */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingRight: 20 }}
        >
          <View style={styles.itemsRow}>
            
            {/* PRODUCT 1 */}
            <View style={styles.productCard}>
              <View style={styles.imageWrapper}>
                <Image
                  source={{
                    uri: "https://imgs.search.brave.com/mZvo6B9tXdEqQTrRttU_vFhU9u_JEC8R9JnTNO5WVzg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTQ3/MDQ1MTczNS9waG90/by9maW5pc2hpbmct/dG91Y2guanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPU1QUnYt/M2FDRUVENUxYRDIy/cUxsVkhhcmpGTFBl/QXI3bm1GSlc5T3N5/R289",
                  }}
                  style={styles.productImage}
                />

                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>-20%</Text>
                </View>
              </View>

              <Text style={styles.productBrand}>Dorothy Perkins</Text>
              <Text style={styles.productTitle}>Evening Dress</Text>

              <View style={styles.priceRow}>
                <Text style={styles.oldPrice}>$15</Text>
                <Text style={styles.newPrice}>$12</Text>
              </View>
            </View>

            {/* PRODUCT 2 */}
            <View style={styles.productCard}>
              <View style={styles.imageWrapper}>
                <Image
                  source={{
                    uri: "https://imgs.search.brave.com/RBvSb-ckAxm5sqPMR5qlq9bOGZ7aT5svn6tq8qMlb60/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9iZWF1/dHktZmFzaGlvbi1t/b2RlbC1naXJsLXdl/YXJpbmctc3R5bGlz/aC1zdW5nbGFzc2Vz/LWJyb3duLWhhaXIt/NzYwNjA2MzUuanBn",
                  }}
                  style={styles.productImage}
                />

                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>-15%</Text>
                </View>
              </View>

              <Text style={styles.productBrand}>Stilly</Text>
              <Text style={styles.productTitle}>Sport Dress</Text>

              <View style={styles.priceRow}>
                <Text style={styles.oldPrice}>$22</Text>
                <Text style={styles.newPrice}>$19</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>

      {/* ------------------ SECTION 3: NEW COLLECTION GRID ------------------ */}
      <View style={styles.sectionWrapper}>
        
        {/* Top Image */}
        <View>
          <Image
            source={{
              uri: "https://imgs.search.brave.com/gSZ84_CmuMJ1QDDuUnqzgE05vIN8HY_ByM2pxHOXy_Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMudm9ndWUuY29t/L3Bob3Rvcy82OTBh/NmMyZDQ5OTE3MDZi/ZDViZjNiNWEvNDoz/L3dfMTYwMCxjX2xp/bWl0L09kZHMlMjAm/JTIwRW5kcyUyMFBB/UlQlMjBJSV9MYWly/ZC0yLnBuZw",
            }}
            style={styles.fullWidth}
          />
          <Text style={styles.overlayText}>New collection</Text>
        </View>

        {/* Middle Grid */}
        <View style={styles.gridWrapper}>
          <View style={styles.gridBoxLeft}>
            <Text style={styles.gridTextRed}>Summer sale</Text>
          </View>

          <Image
            source={{
              uri: "https://imgs.search.brave.com/18yP6Y_iILbSFTObjIiDfcKW9CYS0EBZxsGcx12czG0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjgv/MjQ2LzE0Ni9zbWFs/bC9mYXNoaW9uLXdv/bWFuLWluLXJlZC1m/bHV0dGVyaW5nLWRy/ZXNzLWJhY2stc2lk/ZS1yZWFyLXZpZXct/Z2xhbW91ci1tb2Rl/bC1kYW5jaW5nLXdp/dGgtbG9uZy1zaWxr/LWZhYnJpYy1mbHlp/bmctb24td2luZC1v/dmVyLW5pZ2h0LXNr/eS1jaXR5LWxpZ2h0/LWxhbmRzY2FwZS1n/ZW5lcmF0aXZlLWFp/LXBob3RvLmpwZw",
            }}
            style={styles.gridRightImage}
          />
          <Text style={styles.mediumOverlayText}>Men’s hoodies</Text>
        </View>

        {/* Bottom Image */}
        <Image
          source={{
            uri: "https://imgs.search.brave.com/bS_Qtijez1nYxkj_pV1KbE7byikVtcIHJFkAlmhwvY8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMTEv/NjMxLzcxMS9zbWFs/bC93b21hbi1mYXNo/aW9uLXNob3ctZnJl/ZS1waG90by5qcGc",
          }}
          style={styles.fullWidthBlack}
        />
        <Text style={styles.overlayTextBottom}>Black</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
  },

  /* SECTION 1 */
  bannerWrapper: { position: "relative" },
  bannerImage: {
    width: "100%",
    height: 450,
  },
  bannerTextBox: {
    position: "absolute",
    bottom: 50,
    left: 25,
  },
  bannerTitle: {
    fontSize: 45,
    fontWeight: "900",
    color: "#fff",
  },
  checkBtn: {
    marginTop: 15,
    backgroundColor: "#ff3b30",
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderRadius: 25,
  },
  checkBtnText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "700",
  },

  /* SECTION 2 */
  sectionWrapper: {
    paddingHorizontal: 20,
    marginTop: 25,
  },
  topWideImage: {
    width: "100%",
    height: 250,
    borderRadius: 15,
  },
  heading: {
    fontSize: 30,
    fontWeight: "900",
    marginTop: 20,
  },
  subHeading: {
    fontSize: 14,
    color: "#888",
    marginBottom: 15,
  },

  /* PRODUCT CARD */
  itemsRow: {
    flexDirection: "row",
    gap: 20,
  },
  productCard: {
    width: 165,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  imageWrapper: {
    position: "relative",
    borderRadius: 14,
    overflow: "hidden",
  },
  productImage: {
    width: "100%",
    height: 190,
    borderRadius: 14,
  },
  discountBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#ff3b30",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  discountText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },

  productBrand: {
    marginTop: 10,
    color: "#777",
    fontSize: 12,
  },
  productTitle: {
    fontSize: 16,
    fontWeight: "800",
    marginTop: 2,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 5,
  },
  oldPrice: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  newPrice: {
    color: "#ff3b30",
    fontWeight: "800",
    fontSize: 16,
  },

  /* SECTION 3 */
  fullWidth: {
    width: "100%",
    height: 250,
    borderRadius: 15,
  },
  fullWidthBlack: {
    width: "100%",
    height: 250,
    borderRadius: 15,
    marginTop: 20,
  },
  overlayText: {
    position: "absolute",
    bottom: 25,
    left: 20,
    fontSize: 34,
    fontWeight: "900",
    color: "#fff",
  },
  overlayTextBottom: {
    position: "absolute",
    bottom: 70,
    left: 35,
    fontSize: 38,
    fontWeight: "900",
    color: "#fff",
  },

  gridWrapper: {
    marginTop: 15,
    position: "relative",
  },
  gridBoxLeft: {
    height: 120,
    justifyContent: "center",
    paddingLeft: 20,
  },
  gridTextRed: {
    fontSize: 28,
    fontWeight: "900",
    color: "#ff3b30",
  },
  gridRightImage: {
    width: "100%",
    height: 250,
    borderRadius: 15,
    marginTop: 10,
  },
  mediumOverlayText: {
    position: "absolute",
    bottom: 40,
    left: 30,
    fontSize: 32,
    fontWeight: "900",
    color: "#fff",
  },
});
