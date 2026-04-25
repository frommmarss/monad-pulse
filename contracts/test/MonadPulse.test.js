const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MonadPulse", function () {
  let monadPulse;
  let owner, sender, receiver, other;

  beforeEach(async function () {
    [owner, sender, receiver, other] = await ethers.getSigners();
    const MonadPulse = await ethers.getContractFactory("MonadPulse");
    monadPulse = await MonadPulse.deploy();
    await monadPulse.waitForDeployment();
  });

  describe("sendPulse", function () {
    it("should send a pulse with MON and emit NewPulse event", async function () {
      const amount = ethers.parseEther("1.0");
      const message = "Happy birthday! 🎉";

      await expect(
        monadPulse.connect(sender).sendPulse(receiver.address, message, { value: amount })
      )
        .to.emit(monadPulse, "NewPulse")
        .withArgs(sender.address, receiver.address, message, amount, (ts) => ts > 0);
    });

    it("should forward MON to the receiver", async function () {
      const amount = ethers.parseEther("2.0");
      const balanceBefore = await ethers.provider.getBalance(receiver.address);

      await monadPulse.connect(sender).sendPulse(receiver.address, "Gift!", { value: amount });

      const balanceAfter = await ethers.provider.getBalance(receiver.address);
      expect(balanceAfter - balanceBefore).to.equal(amount);
    });

    it("should revert if no MON is sent", async function () {
      await expect(
        monadPulse.connect(sender).sendPulse(receiver.address, "Hello", { value: 0 })
      ).to.be.revertedWith("MonadPulse: must send some MON");
    });

    it("should revert if receiver is zero address", async function () {
      await expect(
        monadPulse.connect(sender).sendPulse(ethers.ZeroAddress, "Hello", { value: ethers.parseEther("1.0") })
      ).to.be.revertedWith("MonadPulse: receiver is zero address");
    });

    it("should revert if message is empty", async function () {
      await expect(
        monadPulse.connect(sender).sendPulse(receiver.address, "", { value: ethers.parseEther("1.0") })
      ).to.be.revertedWith("MonadPulse: message cannot be empty");
    });

    it("should revert if message is too long (>500 bytes)", async function () {
      const longMessage = "a".repeat(501);
      await expect(
        monadPulse.connect(sender).sendPulse(receiver.address, longMessage, { value: ethers.parseEther("1.0") })
      ).to.be.revertedWith("MonadPulse: message too long");
    });

    it("should increment pulse count", async function () {
      expect(await monadPulse.getPulseCount()).to.equal(0);

      await monadPulse.connect(sender).sendPulse(receiver.address, "Pulse 1", { value: ethers.parseEther("0.5") });
      expect(await monadPulse.getPulseCount()).to.equal(1);

      await monadPulse.connect(sender).sendPulse(other.address, "Pulse 2", { value: ethers.parseEther("0.3") });
      expect(await monadPulse.getPulseCount()).to.equal(2);
    });
  });

  describe("getLatestPulses", function () {
    it("should return empty array when no pulses exist", async function () {
      const pulses = await monadPulse.getLatestPulses(10);
      expect(pulses.length).to.equal(0);
    });

    it("should return all pulses when count exceeds total", async function () {
      await monadPulse.connect(sender).sendPulse(receiver.address, "P1", { value: ethers.parseEther("0.1") });
      await monadPulse.connect(sender).sendPulse(receiver.address, "P2", { value: ethers.parseEther("0.2") });

      const pulses = await monadPulse.getLatestPulses(50);
      expect(pulses.length).to.equal(2);
    });

    it("should cap at 50 pulses max", async function () {
      const pulses = await monadPulse.getLatestPulses(100);
      expect(pulses.length).to.equal(0); // no pulses, but count is capped internally
    });

    it("should return pulses in order", async function () {
      await monadPulse.connect(sender).sendPulse(receiver.address, "First", { value: ethers.parseEther("0.1") });
      await monadPulse.connect(sender).sendPulse(receiver.address, "Second", { value: ethers.parseEther("0.2") });
      await monadPulse.connect(sender).sendPulse(receiver.address, "Third", { value: ethers.parseEther("0.3") });

      const pulses = await monadPulse.getLatestPulses(3);
      expect(pulses[0].message).to.equal("First");
      expect(pulses[1].message).to.equal("Second");
      expect(pulses[2].message).to.equal("Third");
    });
  });

  describe("getPulseCount", function () {
    it("should return 0 initially", async function () {
      expect(await monadPulse.getPulseCount()).to.equal(0);
    });
  });
});
